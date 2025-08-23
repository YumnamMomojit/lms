"use server";

import { auth } from '@clerk/nextjs/server';
import { getSupabaseClient } from '../supabase';
import { companionFormSchema } from '../validators';
import * as z from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

type GetAllCompanionsParams = {
  search?: string;
  subject?: string;
};

export const getAllCompanions = async ({ search, subject }: GetAllCompanionsParams) => {
  try {
    const supabase = await getSupabaseClient();
    if (!supabase) {
      throw new Error("Supabase client not found");
    }

    let query = supabase.from('companions').select('*');

    if (search) {
      query = query.or(`name.ilike.%${search}%,subject.ilike.%${search}%,topic.ilike.%${search}%`);
    }

    if (subject) {
      query = query.eq('subject', subject);
    }

    const { data, error } = await query;

    if (error) {
      throw new Error(`Supabase error: ${error.message}`);
    }

    return data;

  } catch (error) {
    console.error("Error fetching companions:", error);
    return [];
  }
};

export const getUserCompanions = async () => {
  try {
    const { userId } = auth();
    if (!userId) {
      throw new Error("Unauthorized");
    }

    const supabase = await getSupabaseClient();
    if (!supabase) {
      throw new Error("Supabase client not found");
    }

    const { data, error } = await supabase
      .from('companions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Supabase error: ${error.message}`);
    }

    return data;

  } catch (error) {
    console.error("Error fetching user companions:", error);
    return [];
  }
};

export const getUserSessions = async () => {
  try {
    const { userId } = auth();
    if (!userId) {
      throw new Error("Unauthorized");
    }

    const supabase = await getSupabaseClient();
    if (!supabase) {
      throw new Error("Supabase client not found");
    }

    const { data, error } = await supabase
      .from('session_history')
      .select(`
        *,
        companion:companions (
          name,
          subject
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Supabase error: ${error.message}`);
    }

    return data;

  } catch (error) {
    console.error("Error fetching user sessions:", error);
    return [];
  }
};

export const getRecentSessions = async () => {
  try {
    const supabase = await getSupabaseClient();
    if (!supabase) {
      throw new Error("Supabase client not found");
    }

    const { data, error } = await supabase
      .from('session_history')
      .select(`
        *,
        companion:companions (
          name,
          subject
        )
      `)
      .order('created_at', { ascending: false })
      .limit(10);

    if (error) {
      throw new Error(`Supabase error: ${error.message}`);
    }

    return data;

  } catch (error) {
    console.error("Error fetching recent sessions:", error);
    return [];
  }
};

export const addToSessionHistory = async (companionId: string) => {
  try {
    const { userId } = auth();
    if (!userId) {
      throw new Error("Unauthorized");
    }

    const supabase = await getSupabaseClient();
    if (!supabase) {
      throw new Error("Supabase client not found");
    }

    const { error } = await supabase
      .from('session_history')
      .insert([{ user_id: userId, companion_id: companionId }]);

    if (error) {
      throw new Error(`Supabase error: ${error.message}`);
    }

    revalidatePath('/journey');

  } catch (error) {
    console.error("Error adding to session history:", error);
  }
};

export const getCompanion = async (id: string) => {
  try {
    const supabase = await getSupabaseClient();
    if (!supabase) {
      throw new Error("Supabase client not found");
    }

    const { data, error } = await supabase
      .from('companions')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new Error(`Supabase error: ${error.message}`);
    }

    return data;

  } catch (error) {
    console.error(`Error fetching companion with id ${id}:`, error);
    return null;
  }
};

export const createCompanion = async (values: z.infer<typeof companionFormSchema>) => {
  try {
    const { userId } = auth();
    if (!userId) {
      throw new Error("Unauthorized");
    }

    const supabase = await getSupabaseClient();
    if (!supabase) {
      throw new Error("Supabase client not found");
    }

    const { data, error } = await supabase
      .from('companions')
      .insert([
        {
          user_id: userId,
          name: values.name,
          subject: values.subject,
          topic: values.topic,
          style: values.style,
          voice: values.voice,
          duration: values.duration,
        },
      ])
      .select();

    if (error) {
      throw new Error(`Supabase error: ${error.message}`);
    }

    // Revalidate the path to show the new companion
    revalidatePath('/');
    revalidatePath('/library');
    revalidatePath('/journey');

    // Redirect to the new companion's page
    if (data && data[0]) {
      redirect(`/companion/${data[0].id}`);
    } else {
      redirect('/');
    }

  } catch (error) {
    console.error("Error creating companion:", error);
    // It's better to return an error object than to throw here
    // so the client-side form can display a message.
    return { error: "Failed to create companion." };
  }
};
