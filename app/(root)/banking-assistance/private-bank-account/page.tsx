import { metadataFor, BankingServicePage } from "../_shared/content";

export const metadata = metadataFor("private-bank-account");

export default function Page() {
  return <BankingServicePage slug="private-bank-account" />;
}
