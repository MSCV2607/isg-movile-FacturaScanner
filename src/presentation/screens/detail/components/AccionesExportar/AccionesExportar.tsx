import { View } from 'react-native';

import { useEmpresaElegida } from '@presentation/state/EmpresaElegidaContext';

import { AccionFila } from '../AccionFila';
import { DetailCard } from '../DetailCard';
import { styles } from './AccionesExportar.styles';

type AccionesExportarProps = {
  accionEnCurso: 'excel' | 'fotos' | 'compartir' | null;
  onExcel: () => void;
  onCompartir: () => void;
  /** Para lo que todavía no está disponible (envío por correo). */
  onProximamente: () => void;
};

export function AccionesExportar({ accionEnCurso, onExcel, onCompartir, onProximamente }: AccionesExportarProps) {
  const { empresa } = useEmpresaElegida();

  return (
    <DetailCard title="Exportar y enviar">
      <View style={styles.list}>
        <AccionFila
          icono="grid-outline"
          destacadaVerde
          titulo="Exportar a Excel"
          descripcion="Genera un archivo .xlsx con los datos y los ítems."
          cargando={accionEnCurso === 'excel'}
          onPress={onExcel}
        />
        <View style={styles.divider} />
        <AccionFila
          icono="mail-outline"
          titulo="Enviarme por correo"
          descripcion="A tu correo, con el Excel y la foto adjuntos."
          etiqueta="Próximamente"
          onPress={onProximamente}
        />
        <View style={styles.divider} />
        <AccionFila
          icono="sync-outline"
          titulo={`Sincronizar con la base de ${empresa?.nombre || 'la empresa'}`}
          descripcion="Se guardarán los datos en la base de datos de la empresa."
          etiqueta="Próximamente"
        />
        <View style={styles.divider} />
        <AccionFila
          icono="share-social-outline"
          titulo="Compartir"
          descripcion="Elegí a dónde enviarla: WhatsApp, Drive u otra app."
          cargando={accionEnCurso === 'compartir'}
          onPress={onCompartir}
        />
      </View>
    </DetailCard>
  );
}
