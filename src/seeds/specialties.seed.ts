import { DataSource } from 'typeorm';
import { Specialty } from 'src/modules/specialties/entities/specialty.entity';


const specialtiesData = [
    { name: 'Alergología', isActive: true },
    { name: 'Anestesiología y reanimación', isActive: true },
    { name: 'Aparato digestivo', isActive: true },
    { name: 'Pediatría', isActive: true },
    { name: 'Cardiología', isActive: true },
    { name: 'Endocrinología y nutrición', isActive: true },
    { name: 'Geriatría', isActive: true },
    { name: 'Hematología y hemoterapia', isActive: true },
    { name: 'Medicina espacial', isActive: true },
    { name: 'Medicina intensiva', isActive: true },
    { name: 'Medicina interna', isActive: true },
    { name: 'Medicina legal y forense', isActive: true },
    { name: 'Medicina preventiva y salud pública', isActive: true },
    { name: 'Medicina del trabajo', isActive: true },
    { name: 'Nefrología', isActive: true },
    { name: 'Neumología', isActive: true },
    { name: 'Neurología', isActive: true },
    { name: 'Neurofisiología Clínica', isActive: true },
    { name: 'Oncología médica', isActive: true },
    { name: 'Oncología radioterápica', isActive: true },
    { name: 'Pediatría', isActive: true },
    { name: 'Psiquiatría', isActive: true },
    { name: 'Psiquiatría infantil y de la adolescencia', isActive: true },
    { name: 'Medicina Física y Rehabilitación', isActive: true },
    { name: 'Reumatología', isActive: true },
    { name: 'Neumología', isActive: true },
    { name: 'NeumologíMedicina familiar y comunitariaa', isActive: true },
    { name: 'Cirugía cardiovascular', isActive: true },
    { name: 'Cirugía general y del aparato digestivo', isActive: true },
    { name: 'Cirugía oral y maxilofacial', isActive: true },
    { name: 'Cirugía ortopédica y traumatología', isActive: true },
    { name: 'Cirugía pediátrica', isActive: true },
    { name: 'Cirugía plástica, estética y reparadora', isActive: true },
    { name: 'Cirugía torácica', isActive: true },
    { name: 'Neurocirugía', isActive: true },
    { name: 'Angiología y cirugía vascular', isActive: true },
    { name: 'Dermatología médico-quirúrgica y venereología', isActive: true },
    { name: 'Obstetricia y ginecología', isActive: true },
    { name: 'Oftalmología', isActive: true },
    { name: 'Otorrinolaringología', isActive: true },
    { name: 'Urología', isActive: true },
    { name: 'Análisis clínicos', isActive: true },
    { name: 'Anatomía patológica', isActive: true },
    { name: 'Bioquímica clínica', isActive: true },
    { name: 'Farmacología clínica', isActive: true },
    { name: 'Inmunología', isActive: true },
    { name: 'Medicina nuclear', isActive: true },
    { name: 'Microbiología y parasitología', isActive: true },
    { name: 'Neurofisiología clínica', isActive: true },
    { name: 'Radiodiagnóstico', isActive: true },
];



export async function seedSpecialties(dataSource: DataSource) {
    const repo = dataSource.getRepository(Specialty);
    for(const m of specialtiesData){
        m.name = m.name.toUpperCase();
        const exists = await repo.findOne({ where: { name: m.name } });
        if (!exists) {
            await repo.save(repo.create(m));
            console.log(`[seed] Specialty ${m.name} creada`);
        }
    }
}