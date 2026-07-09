import { supabase } from "@/lib/supabase";

export default async function handler(request, response) {
  // Guard Clause
  if (request.method !== "POST")
    return response.status(405).json({
      success: false,
      message: "Please make a POST Request.",
    });
  const contactData = JSON.parse(request.body);
  // supabase request
  const { error } = await supabase.from("contact").insert([contactData]);

  if (error)
    return response.status(500).json({
      success: false,
      message: "Could not send your message. Please try again later.",
    });

  response.status(200).json({
    success: true,
    message: "Thanks for your message. Well will be in touch soon :)",
  });
}
