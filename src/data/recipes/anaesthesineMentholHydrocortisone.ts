import { dosageFormTests } from '@/data/dosageForms';
import { ProtocolFormValues } from '@/lib/schemas/protocolSchema';

const calculations = [
    'Obliczenie ilości Lekobazy (ad 200,0):',
    '200,0 g - (6,0 + 4,0 + 4,0 + 80,0) = 200,0 g - 94,0 g = 106,0 g Lekobazy',
    '',
    'Uwaga: Anaesthesinum i Menthol tworzą mieszaninę eutektyczną — nie mieszać bezpośrednio.',
];

const execution = [
    'PRZYGOTOWANIE STANOWISKA I SPRZĘTU:',
    '1. Do wytarowanej tuby odważam Lekobaze;',
    '2. Do wytarowanej zlewki odważam Aquae destillatae;',
    '3. Na wytarowanej podkładce pergaminowej odważam  Anaesthesini;',
    '4. Odważoną Anaesthesinum przenoszę do moździerza, dodaję niewielką ilość Lekobazy (ok. 5 g) i wstępnie mieszam pistlem do uzyskania jednorodnej pasty',
    '6. Na wytarowanej podkładce pergaminowej odważam Mentholum przenoszę do oddzielnego moździerza, dodaję niewielką ilość Lekobazy i rozcieram do uzyskania jednolitej konsystencji;',
    '7. Przygotowaną pastę Mentholi przenoszę do pierwszego moździerza, łącząc z pastą Anaesthesini;',
    '8. Na wytarowanej podkładce pergaminowej odważam Hydrocortisoni i wsypuję do moździerza i ucieram z pozostałymi substancjami i dodaje do tuby z lekobazą;',
    '9. Uruchamiam unguentator, mieszam przez ok. 1 minutę przy małych obrotach, aby wstępnie rozprowadzić substancje stałe w podłożu;',
    '10. Stopniowo, dzieląc na 4 porcje, dodaję odważone Aquae destillatae, mieszajac na wolnych obrotach przez 1 minutę po każdej porcji wody;',
    '11. Po dodaniu i wymieszaniu ostatniej porcji wyjmuję mieszadło, zamykam tubę i naklejam uzupełnioną etykietę i naklejkę przechowywać w lodówce .',
    '12. Sprzątam stanowisko pracy',
];

export const anaesthesineMentholHydrocortisoneRecipe: {
    id: string;
    name: string;
    formData: ProtocolFormValues;
} = {
    id: 'anaesthesine_menthol_hydrocortisone_1',
    name: 'Anaesthesini + Mentholi + Hydrocortisoni + Lekobaza',
    formData: {
        patientName: '',
        doctorName: '',
        prescriptionNumber: '',
        dosageForm: 'ointment',
        totalAmount: 200,
        isSterile: false,
        ingredients: [
            {
                ingredientId: 'anaesthesini',
                amount: '6.0',
                batch: '',
                expiryDate: '',
            },
            {
                ingredientId: 'mentholi',
                amount: '4.0',
                batch: '',
                expiryDate: '',
            },
            {
                ingredientId: 'hydrocortisoni',
                amount: '4.0',
                batch: '',
                expiryDate: '',
            },
            {
                ingredientId: 'aquae_purificatae',
                amount: '80.0',
                batch: '',
                expiryDate: '',
            },
            {
                ingredientId: 'lekobaza',
                amount: 'ad 200.0',
                batch: '',
                expiryDate: '',
            },
        ],
        extra: {
            usage: 'Świąd skóry, stany zapalne z towarzyszącym świądem, ukąszenia owadów',
            dosage: '2–3x dziennie cienką warstwą na zmienione miejsca',
            shelfLife: '14d',
            storage: 'fridge',
            packaging: 'tube_200',
            calculations: calculations.join('\n'),
            execution: execution.join('\n'),
            comment:
                'Anaesthesinum (benzokaina) i Mentholum tworzą mieszaninę eutektyczną — wprowadzone do podłoża osobno, po wstępnej adsorpcji na Lekobazie, w celu uniknięcia upłynnienia masy.',
            tests: String(dosageFormTests['ointment']),
        },
    },
};
