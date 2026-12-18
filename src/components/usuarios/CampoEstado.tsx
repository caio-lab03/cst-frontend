import { Campo, inputClass } from "@/components/ui/Field";
import { estados } from "@/lib/constantes";

export function CampoEstado({ label = "Estado", padrao = "", required = true }: { label?: string; padrao?: string; required?: boolean }) {
  return (
    <Campo label={label}>
      <select name="estado" required={required} className={inputClass} defaultValue={padrao}>
        <option value="" disabled={required}>
          {required ? "Selecione" : "Não se aplica"}
        </option>
        {Object.entries(estados).map(([uf, nome]) => (
          <option key={uf} value={uf}>
            {nome}
          </option>
        ))}
      </select>
    </Campo>
  );
}
