import { Controller, Get } from '@nestjs/common';
import { SUPPORTED_MODELS, type SupportedModel } from '@prompt-optimizer/common-lib/models';

@Controller('models')
export class ModelsController {
  @Get()
  getModels(): readonly SupportedModel[] {
    return SUPPORTED_MODELS;
  }
}
