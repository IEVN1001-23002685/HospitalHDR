<?php

use App\Models\Doctor;
use App\Models\Especialidad;
use App\Support\JsonLd\SchemaGraph;

/**
 * Miembros válidos del enum MedicalSpecialty de schema.org (V30.1, 2026-09-16).
 * Si specialty-map.json apunta a un valor fuera de esta lista, el test falla.
 */
const MEMBERS_MEDICAL_SPECIALTY = 'Anesthesia|Audiology|Cardiovascular|CommunityHealth|Dentistry|Dermatology|DietNutrition|Emergency|Endocrine|Gastroenterologic|Genetic|Geriatric|Gynecologic|Hematologic|Infectious|LaboratoryScience|Midwifery|Musculoskeletal|Neurologic|Nursing|Obstetric|Oncologic|Ophthalmology|Optometric|Otolaryngologic|Pathology|Pediatric|PharmacySpecialty|Physiotherapy|PlasticSurgery|Podiatric|PrimaryCare|Psychiatric|PublicHealth|Pulmonary|Radiography|Renal|RespiratoryTherapy|Rheumatologic|SpeechPathology|Surgical|Toxicologic|Urologic';

function doctorDePrueba(string $especialidad = 'Oftalmología'): Doctor
{
    $doctor = new Doctor([
        'nombre' => 'Raúl',
        'apellido' => 'Hernández Centeno',
        'slug' => 'raul-hernandez-centeno',
        'grado_prefijo' => 'Dr.',
        'cedula' => '1234567',
        'imagen_perfil' => 'images/doctores/raul-hernandez-centeno.jpg',
    ]);

    $doctor->setRelation('especialidad', new Especialidad(['nombre' => $especialidad]));

    return $doctor;
}

test('compose envuelve los nodos en un @graph con un solo @context y serializa compacto', function () {
    $json = SchemaGraph::compose([
        ['@type' => 'Hospital', '@id' => 'https://hospitalhdr.com/#hospital'],
        ['@type' => 'WebSite'],
    ]);

    $decoded = json_decode($json, true, 512, JSON_THROW_ON_ERROR);

    expect($decoded['@context'])->toBe('https://schema.org')
        ->and($decoded['@graph'])->toHaveCount(2)
        ->and($json)->toContain('"@type":"Hospital"');
});

test('compose descarta nodos vacíos', function () {
    $decoded = json_decode(SchemaGraph::compose([null, [], ['@type' => 'WebSite']]), true);

    expect($decoded['@graph'])->toHaveCount(1);
});

test('hospital usa las coordenadas del perfil de Google, redes sociales y ambos teléfonos', function () {
    $hospital = SchemaGraph::hospital();

    expect($hospital['@id'])->toBe('https://hospitalhdr.com/#hospital')
        ->and($hospital['geo']['@id'])->toBe('https://hospitalhdr.com/#geo')
        ->and($hospital['geo']['latitude'])->toBe('21.1187232')
        ->and($hospital['geo']['longitude'])->toBe('-101.6758424')
        ->and($hospital['address']['@id'])->toBe('https://hospitalhdr.com/#address')
        ->and($hospital['areaServed'])->toBe('León, Guanajuato')
        ->and($hospital['sameAs'])->toBe([
            'https://www.facebook.com/hospital.hdr.leon/',
            'https://www.instagram.com/hospitalhrraulhernandez/',
        ])
        ->and($hospital['contactPoint'])->toHaveCount(2)
        ->and($hospital['contactPoint'][0]['telephone'])->toBe('+52-477-714-1973')
        ->and($hospital['contactPoint'][1]['telephone'])->toBe('+52-477-714-8266');
});

test('hospital solo declara department hacia la farmacia cuando se pide', function () {
    expect(SchemaGraph::hospital())->not->toHaveKey('department');

    expect(SchemaGraph::hospital(['withPharmacy' => true])['department'])
        ->toBe([['@id' => 'https://hospitalhdr.com/farmacia#farmacia']]);
});

test('el grafo del hospital es idéntico al fragmento compartido', function () {
    $fragmento = json_decode(file_get_contents(resource_path('structured-data/hospital.json')), true);

    expect(SchemaGraph::hospital())->toBe($fragmento);
});

test('physician referencia al hospital, la dirección y la web por @id', function () {
    $physician = SchemaGraph::physician(doctorDePrueba());

    expect($physician['@type'])->toBe('Physician')
        ->and($physician['@id'])->toBe('https://hospitalhdr.com/directorio-medico/raul-hernandez-centeno#physician')
        ->and($physician['worksFor'])->toBe(['@id' => 'https://hospitalhdr.com/#hospital'])
        ->and($physician['address'])->toBe(['@id' => 'https://hospitalhdr.com/#address'])
        ->and($physician['telephone'])->toBe('+52-477-714-1973')
        ->and($physician['image'])->toBe('https://hospitalhdr.com/images/doctores/raul-hernandez-centeno.jpg')
        ->and($physician['identifier']['value'])->toBe('1234567');
});

test('physician traduce la especialidad al enum MedicalSpecialty', function () {
    $physician = SchemaGraph::physician(doctorDePrueba('Oftalmología'));

    expect($physician['medicalSpecialty'])->toBe('Ophthalmology')
        ->and($physician['jobTitle'])->toBe('Oftalmología');
});

test('physician conserva el texto español cuando el enum no tiene equivalencia', function () {
    $physician = SchemaGraph::physician(doctorDePrueba('Alergia e Inmunología Clínica'));

    expect($physician['medicalSpecialty'])->toBe('Alergia e Inmunología Clínica');
});

test('el mapa de especialidades cubre el directorio y solo usa miembros del enum', function () {
    $doctores = json_decode(file_get_contents(resource_path('js/data/doctores.json')), true);
    $mapa = json_decode(file_get_contents(resource_path('structured-data/specialty-map.json')), true);

    $especialidades = array_values(array_unique(array_column($doctores, 'especialidad')));
    sort($especialidades);

    $claves = array_keys($mapa);
    sort($claves);

    expect($claves)->toBe($especialidades);

    $validos = explode('|', MEMBERS_MEDICAL_SPECIALTY);

    foreach ($mapa as $especialidad => $valor) {
        if ($valor === null) {
            continue;
        }

        foreach ((array) $valor as $enum) {
            expect($enum)->toBeIn($validos);
        }
    }
});

test('services genera un ItemList con8 MedicalProcedure anclados por @id', function () {
    $nodos = SchemaGraph::services();
    $itemList = $nodos[0];
    $procedimientos = array_slice($nodos, 1);
    $servicios = json_decode(file_get_contents(resource_path('js/data/servicios.json')), true);

    expect($itemList['@type'])->toBe('ItemList')
        ->and($itemList['@id'])->toBe('https://hospitalhdr.com/servicios#list')
        ->and($itemList['itemListElement'])->toHaveCount(count($servicios))
        ->and($procedimientos)->toHaveCount(count($servicios));

    foreach ($procedimientos as $index => $procedimiento) {
        $servicio = $servicios[$index];

        expect($procedimiento['@type'])->toBe('MedicalProcedure')
            ->and($procedimiento['@id'])->toBe('https://hospitalhdr.com/servicios#servicio-'.$servicio['id'])
            ->and($procedimiento['name'])->toBe($servicio['nombre'])
            ->and($procedimiento['description'])->toBe($servicio['descripcion'])
            ->and($itemList['itemListElement'][$index]['item'])->toBe(['@id' => $procedimiento['@id']]);
    }
});

test('directoryItemList lista a los médicos con grado y url canónica', function () {
    $itemList = SchemaGraph::directoryItemList([
        ['slug' => 'raul-hernandez-centeno', 'nombre' => 'Raúl', 'apellido' => 'Hernández Centeno', 'grado_prefijo' => 'Dr.'],
        ['slug' => 'jaime-ivan-bustamante-garcia', 'nombre' => 'Jaime Iván', 'apellido' => 'Bustamante García', 'grado_prefijo' => null],
    ]);

    expect($itemList['@type'])->toBe('ItemList')
        ->and($itemList['@id'])->toBe('https://hospitalhdr.com/directorio-medico#list')
        ->and($itemList['itemListElement'])->toHaveCount(2)
        ->and($itemList['itemListElement'][0]['name'])->toBe('Dr. Raúl Hernández Centeno')
        ->and($itemList['itemListElement'][0]['item'])->toBe('https://hospitalhdr.com/directorio-medico/raul-hernandez-centeno')
        ->and($itemList['itemListElement'][1]['name'])->toBe('Jaime Iván Bustamante García')
        ->and($itemList['itemListElement'][1]['position'])->toBe(2);
});

test('breadcrumb numera los niveles desde1 y se ancla en la última url', function () {
    $breadcrumb = SchemaGraph::breadcrumb([
        ['name' => 'Inicio', 'url' => 'https://hospitalhdr.com/'],
        ['name' => 'Directorio Médico', 'url' => 'https://hospitalhdr.com/directorio-medico'],
        ['name' => 'Dr. Raúl Hernández Centeno', 'url' => 'https://hospitalhdr.com/directorio-medico/raul-hernandez-centeno'],
    ]);

    expect($breadcrumb['@type'])->toBe('BreadcrumbList')
        ->and($breadcrumb['@id'])->toBe('https://hospitalhdr.com/directorio-medico/raul-hernandez-centeno#breadcrumb')
        ->and($breadcrumb['itemListElement'])->toHaveCount(3)
        ->and($breadcrumb['itemListElement'][0]['position'])->toBe(1)
        ->and($breadcrumb['itemListElement'][2]['position'])->toBe(3);
});

test('webpage enlaza con el sitio y el hospital; medicalWebPage añade mainEntity', function () {
    $webpage = SchemaGraph::webpage('https://hospitalhdr.com/servicios', 'Servicios | Hospital', 'CollectionPage', 'Descripción');
    $medica = SchemaGraph::medicalWebPage('https://hospitalhdr.com/directorio-medico/x', 'Página', null, 'https://hospitalhdr.com/directorio-medico/x#physician');

    expect($webpage['@id'])->toBe('https://hospitalhdr.com/servicios#webpage')
        ->and($webpage['@type'])->toBe('CollectionPage')
        ->and($webpage['isPartOf'])->toBe(['@id' => 'https://hospitalhdr.com/#website'])
        ->and($webpage['about'])->toBe(['@id' => 'https://hospitalhdr.com/#hospital'])
        ->and($webpage['description'])->toBe('Descripción')
        ->and($medica['@type'])->toBe('MedicalWebPage')
        ->and($medica['mainEntity'])->toBe(['@id' => 'https://hospitalhdr.com/directorio-medico/x#physician'])
        ->and($medica)->not->toHaveKey('description');
});
