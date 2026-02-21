import { DoctorVerificationStatus } from "src/common/enums/doctor-verification-status.enum";


export class ChangeDoctorStatusDto {
  status: DoctorVerificationStatus;
  reason?: string;
}
