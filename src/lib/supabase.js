import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null

export async function submitContactMessage({ name, email, subject, message }) {
  if (!supabase) throw new Error('Supabase is not configured.')

  const { error } = await supabase.from('contact_messages').insert([
    {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    },
  ])

  if (error) throw error
}

export async function subscribeNewsletter(email) {
  if (!supabase) throw new Error('Supabase is not configured.')

  const { error } = await supabase.from('newsletter_subscribers').insert([
    { email: email.trim() },
  ])

  if (error) {
    if (error.code === '23505') {
      throw new Error('This email is already subscribed.')
    }
    throw error
  }
}

export async function fetchProjects() {
  if (!supabase) return null

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true })

  if (error) throw error
  return data
}
