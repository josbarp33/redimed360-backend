import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException, InternalServerErrorException } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { ConfigService } from "@nestjs/config";
import { firstValueFrom } from "rxjs";

@Injectable()
export class DolarPricePipe implements PipeTransform {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async transform(value: any, metadata: ArgumentMetadata): Promise<number> {
    // 1. Validar que el valor de entrada sea un número
    const numericValue = Number(value);
    if (isNaN(numericValue)) {
      throw new BadRequestException(`El valor proporcionado no es un número válido.`);
    }

    // 2. Obtener la URL desde las variables de entorno (.env)
    const apiUrl = this.configService.get<string>('URL_DOLARAPI');
    
    if (!apiUrl) {
      throw new InternalServerErrorException('URL_DOLARAPI no está configurada en el sistema.');
    }

    try {
      // 3. Hacer la petición GET a la API externa
      const response = await firstValueFrom(this.httpService.get(apiUrl));

      // 4. Extraer el campo 'promedio' de la respuesta
      const tasaCambio = response.data.promedio;

      if (!tasaCambio || isNaN(tasaCambio)) {
        throw new InternalServerErrorException('La API externa devolvió un formato de tasa inválido.');
      }

      // 5. Calcular el precio (Valor de entrada * Promedio)
      const precioCalculado = numericValue * tasaCambio;

      // 6. Retornar el resultado calculado
      return precioCalculado;

    } catch (error) {
      // Manejo de errores de conexión o de la API externa
      console.error('Error en DolarPricePipe:', error.message);
      throw new InternalServerErrorException('No se pudo obtener la tasa de cambio actual. Por favor intente más tarde.');
    }
  }
}