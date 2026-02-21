import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../modules/users/entities/user.entity';
import { Role } from '../common/enums/role.enum';

export async function createSuperAdmin(dataSource: DataSource) {
  const repo = dataSource.getRepository(User);

  const exists = await repo.findOne({ where: { role: Role.SUPER_ADMIN } });
  if (exists) return;

  const password = await bcrypt.hash('SuperAdmin123!', 10);

  await repo.save({
    email: 'admin@redimed360.com',
    password,
    role: Role.SUPER_ADMIN,
    isEmailVerified: true,
  });

  console.log('✅ SUPER_ADMIN created');
}
