import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req, UseGuards } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCompanyDTO } from './dto/createCompanyDto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { AdminGuard } from 'src/auth/admin.guard';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { PaginatedDto} from './dto/paginatedCompanyDto';
import { CompaniesService } from './companies.service';


@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
@Controller('companies')
export class CompaniesController {
    constructor(private service: CompaniesService){}

    @Post()
    @UseGuards(AdminGuard)
    async createCompany(@Body() data: CreateCompanyDTO){
        return this.service.createCompany(data);
    }

    @Get()
    async getAllCompanies(){
        return this.service.getAllCompanies();
    } 

    @Get(':id')
    async getCompanyById(@Param("id") id: string){
        return await this.service.getCompanyById(id);
    }

    // @Get('paginated')
    // async findPaginated(@Query('page') page: string, @Query('limit') limit: string){
    //     return await this.service.findPaginated(
    //         page ? parseInt(page): 1, 
    //         limit ? parseInt(limit): 5);
    // }

    @Put(':id')
    @UseGuards(AdminGuard)
    async updateCompany(@Param("id") id: string, @Body() data: CreateCompanyDTO){  
        return this.service.updateCompany(id, data);
    }   

    @Delete(':id')
    @UseGuards(AdminGuard)
    async deleteCompany(@Param("id") id: string){
        return this.service.deleteCompany(id);
    }
}
