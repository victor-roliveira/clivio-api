import { supabase } from "../config/supabaseClient";

export const createPsychologist = async (req, res) => {
    const {name, email, crp } = req.body
}