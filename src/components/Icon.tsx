import {
  BarChart3, BellRing, Building2, CalendarCheck, CalendarRange, Clock, FileSpreadsheet, FileX,
  Fingerprint, Hash, IdCard, Languages, Mail, MessageSquare, Monitor, MousePointerClick,
  PackageCheck, Printer, Repeat, ScanBarcode, Search, Settings2, ShieldCheck, Siren, Timer,
  UserCog, Users, Wallet, type LucideProps,
} from "lucide-react";

const map = {
  BarChart3, BellRing, Building2, CalendarCheck, CalendarRange, Clock, FileSpreadsheet, FileX,
  Fingerprint, Hash, IdCard, Languages, Mail, MessageSquare, Monitor, MousePointerClick,
  PackageCheck, Printer, Repeat, ScanBarcode, Search, Settings2, ShieldCheck, Siren, Timer,
  UserCog, Users, Wallet,
};

export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = map[name as keyof typeof map] ?? ShieldCheck;
  return <C {...props} />;
}
