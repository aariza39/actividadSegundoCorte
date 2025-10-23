import { Controller, Get, Param } from '@nestjs/common';
import { UnoService } from './uno.service'; 

@Controller('uno')
export class UnoController {
    constructor(private unoService: UnoService) {} 
    @Get()  
    getUno() {
        return this.unoService.getUno(); 
    }

    @Get('/:tipo')
    getUnoById(@Param('tipo') tipo: string) {
        return this.unoService.getUnoById(tipo  as any);
   
    }

}