export function formatAddress(address) {
  if (!address) {
    return "—";
  }

  const parts = [
    address.street,
    address.city,
    address.state,
    address.postal_code,
    address.country,
  ].filter((part) => part?.trim());

  return parts.length > 0 ? parts.join(", ") : "—";
}

export const emptyAddress = {
  street: "",
  city: "",
  state: "",
  postal_code: "",
  country: "",
};
