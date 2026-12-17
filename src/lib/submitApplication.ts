const formEndpoint = "https://formspree.io/f/mrpklnwj";

export async function submitApplication(
  submissionType: string,
  fields: Record<string, string>,
) {
  const response = await fetch(formEndpoint, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ submissionType, ...fields }),
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) throw new Error("Form submission failed");
}
