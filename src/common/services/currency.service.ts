import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { HttpService } from "@nestjs/axios";
import { firstValueFrom } from "rxjs";

@Injectable()
export class CurrencyService {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async getExchangeRate(): Promise<number> {
    const apiUrl = this.configService.get<string>('URL_DOLARAPI');

    try {
      const response = await firstValueFrom(this.httpService.get(apiUrl ?? ''));
      const rate = response.data.promedio;
      
      if (!rate || isNaN(rate)) {
        throw new Error('Tasa de cambio inválida recibida de la API');
      }
      return rate;
    } catch (error) {
      console.error('Error al obtener tasa de cambio:', error.message);
      // Retornamos 0 para no detener la carga de los planes si falla la API externa
      // Puedes lanzar una excepción si prefieres que falle todo.
      return 0; 
    }
  }
}