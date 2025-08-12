import { supabase } from "../config/supabaseClient";

/**
 * Cria um perfil de psicólogo e o associa a um usuário existente.
 * @param {object} profileData - Dados do perfil { user_id, name, crp, ... }
 * @returns {Promise<object>} O perfil criado.
 */ 

export const createPsychologistProfile = async (profileData) =>{
    const {data, error} = await supabase
        .from("psychologists")
        .insert([profileData])
        .select()
        .single()

    if (error) { 
        console.error('Supabase error: ', error.message)
        throw new Error('Failed to create psychologist profile.')
    }

    return data;
}