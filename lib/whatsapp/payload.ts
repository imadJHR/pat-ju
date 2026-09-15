export interface IncomingWhatsAppMessage {
  id: string;
  from: string;
  timestamp?: string;
  type: string;
  text?: string;
  interactiveId?: string;
  location?: { latitude: number; longitude: number; name?: string; address?: string };
  profileName?: string;
  phoneNumberId?: string;
  businessAccountId?: string;
  displayPhoneNumber?: string;
}

export function record(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown> : {};
}

function array(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function string(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

export function parseWhatsAppWebhook(payload: unknown): IncomingWhatsAppMessage[] {
  const root = record(payload);
  if (root.object !== "whatsapp_business_account") return [];
  const messages: IncomingWhatsAppMessage[] = [];
  for (const entryValue of array(root.entry)) {
    const entry = record(entryValue);
    for (const changeValue of array(entry.changes)) {
      const change = record(changeValue);
      if (change.field !== "messages") continue;
      const value = record(change.value);
      const metadata = record(value.metadata);
      for (const messageValue of array(value.messages)) {
        const message = record(messageValue);
        const id = string(message.id);
        const from = string(message.from);
        const type = string(message.type);
        if (!id || id.length > 256 || !from || !/^\d{7,15}$/.test(from) || !type || message.from_me === true || message.is_echo === true) continue;
        const contact = array(value.contacts).map(record).find(contact => contact.wa_id === from);
        const location = parseLocation(message.location);
        const interactive = record(message.interactive);
        const buttonReply = record(interactive.button_reply);
        const listReply = record(interactive.list_reply);
        const interactiveText = string(buttonReply.title) || string(listReply.title);
        messages.push({
          id, from, type,
          timestamp: string(message.timestamp),
          text: string(record(message.text).body) || interactiveText,
          ...(string(buttonReply.id) || string(listReply.id) ? { interactiveId: string(buttonReply.id) || string(listReply.id) } : {}),
          ...(location ? { location } : {}),
          profileName: string(record(contact?.profile).name),
          phoneNumberId: string(metadata.phone_number_id),
          displayPhoneNumber: string(metadata.display_phone_number),
          businessAccountId: string(entry.id),
        });
      }
    }
  }
  return messages;
}

function parseLocation(value: unknown): IncomingWhatsAppMessage["location"] {
  const location = record(value);
  const latitude = Number(location.latitude);
  const longitude = Number(location.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || Math.abs(latitude) > 90 || Math.abs(longitude) > 180) return undefined;
  return {
    latitude,
    longitude,
    name: string(location.name),
    address: string(location.address),
  };
}
