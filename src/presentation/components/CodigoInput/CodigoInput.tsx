import { Fragment, useEffect, useRef, useState } from 'react';
import { Animated, Text, TextInput, View } from 'react-native';

import { LARGO_CODIGO_EMPRESA, limpiarCodigoEmpresa } from '@domain/rules/codigoEmpresa';

import { styles } from './CodigoInput.styles';

/** Los cuadraditos se separan en dos grupos de 3, como un código de verificación. */
const DIGITOS_POR_GRUPO = 3;
const SACUDIDA = [-10, 10, -8, 8, -4, 0];

export type EstadoCodigoInput = 'normal' | 'error' | 'exito';

type CodigoInputProps = {
  value: string;
  onChangeText: (texto: string) => void;
  estado?: EstadoCodigoInput;
  editable?: boolean;
  autoFocus?: boolean;
  /** Se llama al tocar "listo" en el teclado. */
  onSubmit?: () => void;
};

/** Cursor que parpadea en el cuadradito donde se escribe el próximo dígito. */
function Cursor() {
  const opacidad = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animacion = Animated.loop(
      Animated.sequence([
        Animated.timing(opacidad, { toValue: 0, duration: 520, useNativeDriver: true }),
        Animated.timing(opacidad, { toValue: 1, duration: 520, useNativeDriver: true }),
      ]),
    );
    animacion.start();
    return () => animacion.stop();
  }, [opacidad]);

  return <Animated.View style={[styles.cursor, { opacity: opacidad }]} />;
}

/**
 * Código de 6 dígitos en cuadraditos. Por debajo hay un único campo numérico invisible, así que
 * funciona el teclado numérico, el borrado y también pegar el código completo.
 */
export function CodigoInput({ value, onChangeText, estado = 'normal', editable = true, autoFocus = false, onSubmit }: CodigoInputProps) {
  const [enfocado, setEnfocado] = useState(false);
  const desplazamiento = useRef(new Animated.Value(0)).current;

  // Cuando el código es incorrecto los cuadraditos se sacuden, para que se note sin leer.
  useEffect(() => {
    if (estado !== 'error') return;
    Animated.sequence(
      SACUDIDA.map((destino) => Animated.timing(desplazamiento, { toValue: destino, duration: 60, useNativeDriver: true })),
    ).start();
  }, [estado, desplazamiento]);

  const posicionActiva = Math.min(value.length, LARGO_CODIGO_EMPRESA - 1);

  return (
    <View>
      <Animated.View style={[styles.fila, { transform: [{ translateX: desplazamiento }] }]} pointerEvents="none">
        {Array.from({ length: LARGO_CODIGO_EMPRESA }, (_, indice) => {
          const digito = value[indice];
          const esActiva = enfocado && editable && estado === 'normal' && indice === posicionActiva;

          return (
            <Fragment key={indice}>
              {indice === DIGITOS_POR_GRUPO ? <View style={styles.separador} /> : null}
              <View
                style={[
                  styles.celda,
                  digito !== undefined ? styles.celdaLlena : null,
                  esActiva ? styles.celdaActiva : null,
                  estado === 'error' ? styles.celdaError : null,
                  estado === 'exito' ? styles.celdaExito : null,
                  !editable && estado === 'normal' ? styles.celdaBloqueada : null,
                ]}
              >
                {digito !== undefined ? (
                  <Text style={[styles.digito, estado === 'error' ? styles.digitoError : null, estado === 'exito' ? styles.digitoExito : null]}>
                    {digito}
                  </Text>
                ) : esActiva ? (
                  <Cursor />
                ) : null}
              </View>
            </Fragment>
          );
        })}
      </Animated.View>

      <TextInput
        style={styles.entradaOculta}
        value={value}
        onChangeText={(texto) => onChangeText(limpiarCodigoEmpresa(texto))}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="sms-otp"
        autoFocus={autoFocus}
        editable={editable}
        caretHidden
        selection={{ start: value.length, end: value.length }}
        returnKeyType="done"
        onSubmitEditing={onSubmit}
        onFocus={() => setEnfocado(true)}
        onBlur={() => setEnfocado(false)}
        accessibilityLabel={`Código de tu empresa, ${LARGO_CODIGO_EMPRESA} dígitos`}
      />
    </View>
  );
}
