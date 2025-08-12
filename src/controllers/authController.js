import { supabase } from "../config/supabaseClient";
import { createPsychologistProfile } from "../models/psychologistModel";

export const registerPsychologist = async (req, res) => {
    const {email, password, name, age, number, cpf, crp } = req.body

    const {data: authData, error: authError} = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                role: 'psychologist',
                name: name
            }
        }
    });

    if (authError){
        return res.status(400).json({ error: authError.message })
    }

    if (!authData.user) {
        return res.status(500).json({ error: 'User could not be created.' })
    }

    try {
        const profileData = {
            user_id: authData.user.id,
            name,
            age,
            number, 
            cpf,
            crp
        }

        const psychologistProfile = await createPsychologistProfile(profileData)

        res.status(201).json({
            message: 'Psychologist registered successfully',
            user: authData.user,
            profile: psychologistProfile
        })
    } catch (profileError){
        console.error(profileError)
        return res.status(500).json({ error: 'User was created, but profile creation failed.' })
    }
}