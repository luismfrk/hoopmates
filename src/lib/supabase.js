import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://qqzuihfvqtppucqagtkq.supabase.co'
const supabaseAnonKey = 'sb_publishable_wZXBQ7tfPwuedwDo_HzgOA_DLUTfFPm'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)