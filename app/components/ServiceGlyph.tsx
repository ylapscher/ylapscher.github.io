import {
  AcademicCapIcon,
  BanknotesIcon,
  BuildingOfficeIcon,
  CodeBracketIcon,
} from '@heroicons/react/24/outline';
import type { ServiceIcon } from '../data/services-data';

const glyphs = {
  banknotes: BanknotesIcon,
  building: BuildingOfficeIcon,
  code: CodeBracketIcon,
  academic: AcademicCapIcon,
} as const;

/** Maps a service's icon key to its heroicon, in the signal colour. */
export default function ServiceGlyph({ icon }: { icon: ServiceIcon }) {
  const Glyph = glyphs[icon];
  return <Glyph aria-hidden="true" className="w-6 h-6 text-signal" />;
}
