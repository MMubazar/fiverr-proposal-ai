import {
  IsArray,
  IsBoolean,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

const TONES = [
  'professional',
  'friendly',
  'persuasive',
  'concise',
  'enthusiastic',
];

export class GenerateProposalDto {
  @IsString()
  @MinLength(3)
  @MaxLength(160)
  jobTitle: string;

  @IsString()
  @MinLength(20, { message: 'Add a bit more detail to the job description' })
  @MaxLength(8000)
  jobDescription: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  skills?: string[];

  @IsOptional()
  @IsString()
  platform?: string;

  @IsOptional()
  @IsIn(TONES)
  tone?: string;
}

export class SaveProposalDto extends GenerateProposalDto {
  @IsOptional()
  @IsString()
  proposal?: string;

  @IsOptional()
  @IsString()
  coverLetter?: string;

  @IsOptional()
  @IsString()
  followUp?: string;
}

export class UpdateProposalDto {
  @IsOptional()
  @IsString()
  proposal?: string;

  @IsOptional()
  @IsString()
  coverLetter?: string;

  @IsOptional()
  @IsString()
  followUp?: string;

  @IsOptional()
  @IsBoolean()
  saved?: boolean;
}
