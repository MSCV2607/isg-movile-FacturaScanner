import { ResultadoLogin } from '../entities/ResultadoLogin';

export interface DatosLogin {
  urlAuth: string;
  usuario: string;
  password: string;
  instalacionId: string;
  plataforma: string;
  nombreDispositivo?: string;
}

export interface AuthRepository {
  iniciarSesion(datos: DatosLogin): Promise<ResultadoLogin>;
}
