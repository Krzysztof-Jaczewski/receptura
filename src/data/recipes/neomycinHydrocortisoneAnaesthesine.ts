import { dosageFormTests } from '@/data/dosageForms';
import { ProtocolFormValues } from '@/lib/schemas/protocolSchema';

const calculations = [
    'Obliczanie ilości składników w 3% Sol. Ac. borici:',
    'Acidi borici: 3g × 3% = 0.09g',
    'Aquae purificatae: 3g - 0.09g = 2.91g',
];

const execution = [
    'PRZYGOTOWANIE STANOWISKA I STERYLIZACJA:',
    '1. Moździerz, parowniczkę, trzpień, tłuczek, szpatułki, zlewki, suszę i pakuję w folię aluminiową',
    '2. Sprzęt umieszczam w sterylizatorze powietrznym (suszarce) i wyjaławiam na sucho w 170°C przez 1 godzinę',
    '3. Po zakończeniu sterylizacji sprzęt studzę do temperatury pokojowej, nie otwierając opakowań do momentu użycia;',
    '4. Eucerynę odważam jałową parownicy, przykrywam folią i poddaję sterylizacji suchym gorącem w 160°C przez 1 godzinę i pozostawiam do ostygnięcia',
    '',
    'PRZYGOTOWANIE FAZY WODNEJ:',
    '5. W wyjałowionej zlewce odważam  Aquae purificatae i podgrzewam na łaźni wodnej ;',
    '6. Na wadze analitycznej odważam  Acidum boricum i przenoszę do podgrzanej wody, mieszając do całkowitego rozpuszczenia;',
    '7. Po ostygnięciu roztworu na wadze analitycznej odważam Neomycyni;',
    '8. Neomycynę przenoszę do jałowej zlewki i rozpuszczam w odmierzonej ilości 3% Sol. Ac. borici, mieszając do całkowitego rozpuszczenia;',
    '',
    'PRZYGOTOWANIE FAZY STAŁEJ (ZAWIESINA):',
    '9. W wyjałowionym moździerzu umieszczam odważone Hydrocortisoni oraz Anaesthesini;',
    '10. Substancje dokładnie rozcieram tłuczkiem na jednolity proszek;',
    '11. Do proszku dodaję niewielką ilość Eucerini (ok. 3 g) i ucieram na jednorodną pastę;',
    '12. Do pasty dodaję stopniowo porcjami zawartość zlewki, ucierając do uzyskania jednolitej zawiesiny;',
    '',
    'MIESZANIE I SPORZĄDZANIE:',
    '13. Otwieram jałowy pojemnik do maści przenoszę do niego zawartość moździerza,i resztę euceryny z parowniczki ',
    '14. Montuje jednorazowe sterylne mieszadło na wyjałowiony trzpień i mieszam przez 1.5 minuty zaczynając od małych obrotów stopniowo je zwiększając;',
    '15. Wyjmuję mieszadło i naklejam uzupełnioną etykietę i naklejkę przechowywać w lodówce i chronić przed światłem;',
    '16. Sprzątam stanowisko pracy.',
];

export const neomycinHydrocortisoneAnaesthesineRecipe: {
    id: string;
    name: string;
    formData: ProtocolFormValues;
} = {
    id: 'neomycin_hydrocortisone_anaesthesine_1',
    name: 'Neomycyni + Hydrocortisoni + Anaesthesini + 3% Sol. Ac. borici + Eucerinum',
    formData: {
        patientName: '',
        doctorName: '',
        prescriptionNumber: '',
        dosageForm: 'ointment',
        totalAmount: 34.2,
        isSterile: true,
        ingredients: [
            {
                ingredientId: 'neomycini_sulfatis',
                amount: '0.25',
                batch: '',
                expiryDate: '',
            },
            {
                ingredientId: 'hydrocortisoni',
                amount: '0.35',
                batch: '',
                expiryDate: '',
            },
            {
                ingredientId: 'anaesthesini',
                amount: '0.6',
                batch: '',
                expiryDate: '',
            },
            {
                ingredientId: 'sol_ac_borici_3',
                amount: '3.0',
                batch: '',
                expiryDate: '',
            },
            {
                ingredientId: 'eucerini',
                amount: ' 30.0',
                batch: '',
                expiryDate: '',
            },
        ],
        extra: {
            usage: 'Stany zapalne skóry z towarzyszącym świądem i bólem, zakażenia bakteryjne skóry',
            dosage: '2x dziennie cienką warstwą na zmienione miejsca',
            shelfLife: '14d',
            storage: 'fridge',
            packaging: 'tube_50',
            calculations: calculations.join('\n'),
            execution: execution.join('\n'),
            comment: '',
            tests: String(dosageFormTests['ointment']),
        },
    },
};
