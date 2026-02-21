import { Body, Controller, Get, Post } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiBearerAuth } from "@nestjs/swagger";
import { AdsDoctorService } from "./ads-doctor.service";
import { CreateAdsDto } from "../dto/create-ads.dto";
import { User } from "src/common/decorators/user/user.decorator";

@ApiTags('Ads Doctor')
@ApiBearerAuth()
@Controller('doctor/ads')
export class AdsDoctorController {

    constructor(
        private readonly adsService: AdsDoctorService
    ) {}

    @Post()
    @ApiOperation({ summary: 'Contratar publicidad (crear ad)' })
    @ApiBody({ type: CreateAdsDto })
    @ApiResponse({
        status: 201,
        description: 'Publicidad creada. Retorna Advertisement (id, title, imageUrl, redirectUrl, status, startDate, endDate, planAds, doctor, createdAt).',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'string', format: 'uuid' },
                title: { type: 'string' },
                imageUrl: { type: 'string' },
                redirectUrl: { type: 'string' },
                status: { type: 'string', enum: ['PENDING', 'ACTIVE', 'EXPIRED'] },
                startDate: { type: 'string', format: 'date-time' },
                endDate: { type: 'string', format: 'date-time' },
                createdAt: { type: 'string', format: 'date-time' },
            },
        },
    })
    @ApiResponse({ status: 400, description: 'Datos inválidos o plan/doctor no encontrado' })
    create(
        @User() user,
        @Body() dto: CreateAdsDto
    ) {
        return this.adsService.create(user.userId, dto);
    }

    @Get()
    @ApiOperation({ summary: 'Mis publicidades contratadas' })
    @ApiResponse({
        status: 200,
        description: 'Lista de Advertisement del médico autenticado.',
        schema: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    id: { type: 'string', format: 'uuid' },
                    title: { type: 'string' },
                    imageUrl: { type: 'string' },
                    redirectUrl: { type: 'string' },
                    status: { type: 'string', enum: ['PENDING', 'ACTIVE', 'EXPIRED'] },
                    startDate: { type: 'string', format: 'date-time' },
                    endDate: { type: 'string', format: 'date-time' },
                    createdAt: { type: 'string', format: 'date-time' },
                },
            },
        },
    })
    findAll(
        @User() user
    ) {
        return this.adsService.findAll(user.userId);
    }
}