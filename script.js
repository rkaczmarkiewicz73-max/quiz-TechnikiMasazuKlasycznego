const quizQuestions = [
    {
        question: "Czym jest masaż według definicji podanej w tekście?",
        answers: ["Działanie termiczne na tkanki.", "Ściśle określone oddziaływanie bodźcami mechanicznymi na tkanki organizmu żywego.", "Oddziaływanie wyłącznie na układ nerwowy.", "Lekki dotyk relaksacyjny."],
        correctAnswer: "Ściśle określone oddziaływanie bodźcami mechanicznymi na tkanki organizmu żywego."
    },
    {
        question: "Jakie struktury organizmu są celem bodźca mechanicznego masażu?",
        answers: ["Tylko stawy.", "Powłoki skórne, mięśnie, torebki i więzadła stawowe.", "Wyłącznie kości.", "Jedynie naczynia krwionośne."],
        correctAnswer: "Powłoki skórne, mięśnie, torebki i więzadła stawowe."
    },
    {
        question: "Czym są **reakcje miejscowe** w kontekście masażu?",
        answers: ["Zmiany ogólne wywołane drogą odruchową.", "Zmiany powstające bezpośrednio w masowanych tkankach.", "Reakcje emocjonalne osoby masowanej.", "Zmiany ciśnienia krwi."],
        correctAnswer: "Zmiany powstające bezpośrednio w masowanych tkankach."
    },
    {
        question: "Jakie układy organizmu obejmują **reakcje ogólne** wywołane drogą odruchową?",
        answers: ["Wyłącznie układ ruchu.", "Krążenia, nerwowy, wewnątrzwydzielniczy i inne.", "Tylko układ pokarmowy.", "Układ limfatyczny i mięśniowy."],
        correctAnswer: "Krążenia, nerwowy, wewnątrzwydzielniczy i inne."
    },
    {
        question: "Wymień jeden z czynników, od którego uzależnione są reakcje (odczyn) w organizmie wywołane masażem.",
        answers: ["Kolor włosów.", "Wiek, budowa ciała, płeć.", "Typ obuwia.", "Marka samochodu."],
        correctAnswer: "Wiek, budowa ciała, płeć."
    },
    {
        question: "Jeden z czynników wpływających na reakcje w organizmie to stan psychiczny masowanej osoby. Wymień jeszcze jeden z podanych czynników.",
        answers: ["Długość włosów.", "Faza choroby lub jednostka chorobowa.", "Wysokość nad poziomem morza.", "Liczba posiłków dziennie."],
        correctAnswer: "Faza choroby lub jednostka chorobowa."
    },
    {
        question: "Jak definiowane jest **GŁASKANIE**?",
        answers: ["Ruch z przesuwaniem tkanki masowanej.", "Ruch, w którym dłoń ślizga się po powierzchni skóry, bez przesuwania tkanki masowanej.", "Energiczne uderzenia dłońmi.", "Uciskanie tkanki."],
        correctAnswer: "Ruch, w którym dłoń ślizga się po powierzchni skóry, bez przesuwania tkanki masowanej."
    },
    {
        question: "Jaka technika jest najstarszym i najbardziej rozpowszechnionym ruchem stosowanym w masażu?",
        answers: ["Ugniatanie.", "Rozcieranie.", "Głaskanie.", "Wibracja."],
        correctAnswer: "Głaskanie."
    },
    {
        question: "Kiedy w trakcie zabiegu wykonuje się głaskanie?",
        answers: ["Tylko na początku.", "Tylko na końcu.", "Głaskaniem rozpoczynamy i kończymy masaż oraz przeplatamy poszczególne techniki.", "Wyłącznie w środkowej fazie."],
        correctAnswer: "Głaskaniem rozpoczynamy i kończymy masaż oraz przeplatamy poszczególne techniki."
    },
    {
        question: "W jakim przypadku masaż może ograniczać się **wyłącznie do głaskania**?",
        answers: ["W masażu sportowym.", "W masażu antycellulitowym.", "W przypadku skrajnej bolesności.", "Gdy chcemy silnie pobudzić OUN."],
        correctAnswer: "W przypadku skrajnej bolesności."
    },
    {
        question: "Głaskanie jest techniką:",
        answers: ["Sprężyście odkształcającą tkankę mięśniową.", "Tylko powierzchniową.", "Sprężyście odkształcającą naskórek i skórę właściwą.", "Twardą, drażniącą."],
        correctAnswer: "Sprężyście odkształcającą naskórek i skórę właściwą."
    },
    {
        question: "Jakie jest zalecane tempo wykonywania **głaskania powierzchownego**?",
        answers: ["24-25 ruchów / min.", "60-100 ruchów / min.", "40-50 ruchów / min.", "300 uderzeń / min."],
        correctAnswer: "24-25 ruchów / min."
    },
    {
        question: "Co decyduje o rodzaju techniki głaskania?",
        answers: ["Tylko wiek pacjenta.", "Obwód, powierzchnia masowanej części ciała oraz siła nacisku.", "Wyłącznie pora roku.", "Kolor skóry."],
        correctAnswer: "Obwód, powierzchnia masowanej części ciała oraz siła nacisku."
    },
    {
        question: "W technice głaskania wyróżnia się podział na:",
        answers: ["Ugniatanie płaskie i obejmujące.", "Rozcieranie spiralne i podłużne.", "Głaskanie powierzchowne (łagodne) i głębokie (energiczne).", "Oklepywanie szybkie i wolne."],
        correctAnswer: "Głaskanie powierzchowne (łagodne) i głębokie (energiczne)."
    },
    {
        question: "Jak powinien zaczynać i kończyć się nacisk w czasie głaskania?",
        answers: ["Gwałtownie i z pełną siłą.", "Łagodnie, będąc równomiernie rozłożony na całej powierzchni.", "Powinien być pulsacyjny.", "Tylko na początku i na końcu."],
        correctAnswer: "Łagodnie, będąc równomiernie rozłożony na całej powierzchni."
    },
    {
        question: "Wymień jeden z głównych celów głaskania.",
        answers: ["Likwidacja blizn.", "Przyzwyczajenie pacjenta do dotknięcia terapeuty i znalezienie miejsc chorobowo zmienionych.", "Zwiększenie kurczliwości mięśni o 50%.", "Silne przekrwienie i obrzęk."],
        correctAnswer: "Przyzwyczajenie pacjenta do dotknięcia terapeuty i znalezienie miejsc chorobowo zmienionych."
    },
    {
        question: "Jaki jest efekt delikatnego głaskania na ból?",
        answers: ["Powoduje wzrost bólu.", "Nie ma wpływu.", "Wpływa kojąco.", "Stymuluje tkanki."],
        correctAnswer: "Wpływa kojąco."
    },
    {
        question: "Jaki jest mechaniczny cel głaskania powierzchownego?",
        answers: ["Przyspieszenie krążenia żylnego.", "Mechaniczne usunięcie zrogowaciałych łusek naskórka.", "Zwiększenie temperatury skóry.", "Obniżenie pobudliwości OUN."],
        correctAnswer: "Mechaniczne usunięcie zrogowaciałych łusek naskórka."
    },
    {
        question: "Jaki jest jeden z celów głaskania powierzchownego dotyczący tonusu?",
        answers: ["Obniżenie tonusu.", "Zwiększenie tonusu (napięcia) skórnego i tkanki podskórnej.", "Nie ma wpływu na tonus.", "Zmniejszenie tonusu mięśniowego."],
        correctAnswer: "Zwiększenie tonusu (napięcia) skórnego i tkanki podskórnej."
    },
    {
        question: "Jak głaskanie powierzchowne wpływa na pobudliwość zakończeń nerwów czuciowych skóry?",
        answers: ["Zwiększa pobudliwość.", "Obniża pobudliwość przez działanie uspokajające na OUN.", "Powoduje silne przekrwienie.", "Stymuluje procesy wymiany tlenu."],
        correctAnswer: "Obniża pobudliwość przez działanie uspokajające na OUN."
    },
    {
        question: "Wymień jeden z celów głaskania głębokiego.",
        answers: ["Wyłącznie efekt kosmetyczny.", "Przyspieszenie odpłynięcia krwi żylnej i chłonki w kierunku dosercowym.", "Zwolnienie tętna.", "Obniżenie temperatury skóry."],
        correctAnswer: "Przyspieszenie odpłynięcia krwi żylnej i chłonki w kierunku dosercowym."
    },
    {
        question: "Co powoduje w opróżnionych żyłach powstanie ciśnienia ujemnego podczas głaskania głębokiego?",
        answers: ["Napływ chłonki.", "Napływ krwi z bocznych naczyń żylnych do większych naczyń.", "Obniżenie pobudliwości OUN.", "Wzrost ciśnienia tętniczego."],
        correctAnswer: "Napływ krwi z bocznych naczyń żylnych do większych naczyń."
    },
    {
        question: "Jaki jest efekt głaskania na krążenie tętnicze?",
        answers: ["Zwalnia dopływ krwi tętniczej.", "Powoduje szybsze i lepsze odżywienie tkanek przez napływ krwi tętniczej.", "Wywołuje zastój.", "Powoduje obrzęk."],
        correctAnswer: "Powoduje szybsze i lepsze odżywienie tkanek przez napływ krwi tętniczej."
    },
    {
        question: "Głaskanie głębokie sprzyja zmniejszeniu zastoju i obrzęków dzięki czemu?",
        answers: ["Zwiększa kurczliwość mięśni.", "Pobudzeniu układu krążenia poprzez naprzemienne zwężanie i rozszerzanie światła naczyń.", "Hamowaniu ośrodka oddechowego.", "Działaniu na receptory czucia głębokiego."],
        correctAnswer: "Pobudzeniu układu krążenia poprzez naprzemienne zwężanie i rozszerzanie światła naczyń."
    },
    {
        question: "Głaskanie wykonane na klatce piersiowej może wywołać zjawisko zwolnienia ruchów oddechowych. Jak to jest tłumaczone?",
        answers: ["Pobudzeniem ośrodka oddechowego.", "Hamowaniem czynności wyższych części OUN z następczym obniżeniem pobudliwości ośrodka oddechowego.", "Bezpośrednim uciskiem na przeponę.", "Zwiększeniem kurczliwości mięśni międzyżebrowych."],
        correctAnswer: "Hamowaniem czynności wyższych części OUN z następczym obniżeniem pobudliwości ośrodka oddechowego."
    },
    {
        question: "O ile procent zwiększa się wchłanianie płynów z tkanki podskórnej pod wpływem głaskania głębokiego?",
        answers: ["O 5-10%.", "O 16-58%.", "O ponad 70%.", "O 1-5%."],
        correctAnswer: "O 16-58%."
    },
    {
        question: "Jak głaskanie wykonane **energicznie i rytmicznie** działa na OUN?",
        answers: ["Uspokajająco.", "Pobudzająco.", "Hamująco.", "Nie ma wpływu."],
        correctAnswer: "Pobudzająco."
    },
    {
        question: "Jaki jest efekt energicznego głaskania na skórę?",
        answers: ["Zblednięcie.", "Zaczerwienienie, dając lekkie przekrwienie.", "Miejscowe oziębienie.", "Wzrost napięcia nerwowego."],
        correctAnswer: "Zaczerwienienie, dając lekkie przekrwienie."
    },
    {
        question: "**ROZCIERANIE** to technika polegająca na wykonywaniu ruchów:",
        answers: ["Prostolinijnych, ślizgających się po skórze.", "Kolisto-posuwistych wraz z tkanką masowaną.", "Energicznych uderzeń.", "Unoszenia i wyciskania tkanki."],
        correctAnswer: "Kolisto-posuwistych wraz z tkanką masowaną."
    },
    {
        question: "Jaka jest istota rozcierania?",
        answers: ["Ręka ślizga się po powierzchni.", "Tkanka masowana przesuwa się za ręką masażysty.", "Ruch góra-dół.", "Tylko rozciąganie."],
        correctAnswer: "Tkanka masowana przesuwa się za ręką masażysty."
    },
    {
        question: "Rozcieranie jest najważniejszą i podstawową techniką w procesie:",
        answers: ["Rozluźniania emocjonalnego.", "Kosmetycznym.", "Leczenia.", "Hartowania tkanek."],
        correctAnswer: "Leczenia."
    },
    {
        question: "Rozcieranie to technika sprężyście odkształcająca struktury zbudowane z:",
        answers: ["Tkanki mięśniowej.", "Tkanki nerwowej.", "Tkanki łącznej.", "Naskórka."],
        correctAnswer: "Tkanki łącznej."
    },
    {
        question: "Rozcieranie wykonuje się najczęściej na okolicę... (podaj jeden przykład)",
        answers: ["Brzuśców mięśniowych.", "Powłok skórnych.", "Stawów, torebek stawowych, aparatu więzadłowego.", "Klatki piersiowej."],
        correctAnswer: "Stawów, torebek stawowych, aparatu więzadłowego."
    },
    {
        question: "W leczeniu jakich patologii rozcieranie jest podstawową techniką?",
        answers: ["Otyłości.", "Przykurczy, blizn, bliznowców, zrostów pourazowych.", "Ostrych stanów zapalnych.", "Niedowładów pochodzenia OUN."],
        correctAnswer: "Przykurczy, blizn, bliznowców, zrostów pourazowych."
    },
    {
        question: "Jakie ma zastosowanie rozcieranie w masażu sportowym?",
        answers: ["Tylko relaksacyjne.", "Przy rozgrzewce stawów i mięśni (chociaż jej nie zastąpi).", "Do leczenia żylaków.", "Do obniżania temperatury."],
        correctAnswer: "Przy rozgrzewce stawów i mięśni (chociaż jej nie zastąpi)."
    },
    {
        question: "Rozcieranie głębokie jest określane jako:",
        answers: ["Tonizujące.", "Uspokajające.", "Drażniące (mobilizujące).", "Tylko powierzchowne."],
        correctAnswer: "Drażniące (mobilizujące)."
    },
    {
        question: "Jaki kierunek rozcierania działa **troficznie** na tkanki (poprawia ukrwienie, odżywienie)?",
        answers: ["Poprzeczne.", "Podłużne.", "Spiralne.", "Głębokie."],
        correctAnswer: "Spiralne."
    },
    {
        question: "Jaki kierunek rozcierania działa **rozluźniająco** na receptory ścięgien i powięź mięśniową?",
        answers: ["Spiralne.", "Podłużne.", "Poprzeczne.", "Głębokie."],
        correctAnswer: "Podłużne."
    },
    {
        question: "Jaki kierunek rozcierania działa **mobilizująco**, powoduje uruchomienie ścięgien?",
        answers: ["Podłużne.", "Poprzeczne.", "Spiralne.", "Powierzchowne."],
        correctAnswer: "Poprzeczne."
    },
    {
        question: "Jakie jest tempo wykonywania rozcierania?",
        answers: ["24-25 ruchów / min.", "40-50 ruchów / min.", "60-100 ruchów / min.", "250-300 uderzeń / min."],
        correctAnswer: "60-100 ruchów / min."
    },
    {
        question: "Czym powinno być poprzedzone i zakończone rozcieranie?",
        answers: ["Oklepywaniem.", "Ugniataniem.", "Głaskaniem.", "Wyciskaniem."],
        correctAnswer: "Głaskaniem."
    },
    {
        question: "Jeden z celów rozcierania to obniżenie pobudliwości nerwów. Jaki to daje efekt?",
        answers: ["Przeciwbólowy.", "Pobudzający.", "Rozgrzewający o 5°.", "Hamujący OUN."],
        correctAnswer: "Przeciwbólowy."
    },
    {
        question: "W leczeniu jakich stanów rozcieranie ułatwia wchłanianie?",
        answers: ["Obrzęków, krwiaków, wysięków pozapalnych.", "Nadciśnienia.", "Skoliozy.", "Bólu głowy."],
        correctAnswer: "Obrzęków, krwiaków, wysięków pozapalnych."
    },
    {
        question: "Na co wpływa rozcieranie, powodując uelastycznienie przykurczonych mięśni?",
        answers: ["Wibrację.", "Blizny, torebki stawowe, więzadła, przyczepy mięśniowe.", "Kości.", "Receptory czucia głębokiego."],
        correctAnswer: "Blizny, torebki stawowe, więzadła, przyczepy mięśniowe."
    },
    {
        question: "**UGNIATANIE** to technika polegająca na wykonaniu jakich ruchów?",
        answers: ["Tylko uderzeń.", "Tylko kolisto-posuwistych.", "Przyłożenia, unoszenia, uciskania i wyciskania tkanki masowanej.", "Ślizgania dłoni po skórze."],
        correctAnswer: "Przyłożenia, unoszenia, uciskania i wyciskania tkanki masowanej."
    },
    {
        question: "Jakie jest zalecane tempo wykonywania ugniatania?",
        answers: ["60-100 ruchów / min.", "24-25 ruchów / min.", "40-50 ruchów / min.", "100-120 uderzeń / min."],
        correctAnswer: "40-50 ruchów / min."
    },
    {
        question: "Ugniatanie to technika odkształcająca sprężyście:",
        answers: ["Naskórek i skórę właściwą.", "Tkankę łączną.", "Tkankę mięśniową.", "Torebki stawowe."],
        correctAnswer: "Tkankę mięśniową."
    },
    {
        question: "Jaka jest podstawowa zasada ruchu ręki w ugniataniu?",
        answers: ["Ręka ślizga się po skórze.", "Ręka wyraźnie chwyta za masowany mięsień i stara się odciągnąć od części kostnej.", "Ręka wykonuje ruchy proste wzdłuż włókien.", "Ręka wykonuje tylko wibrację."],
        correctAnswer: "Ręka wyraźnie chwyta za masowany mięsień i stara się odciągnąć od części kostnej."
    },
    {
        question: "Wymień dwa podstawowe chwyty ugniatania.",
        answers: ["Głaskanie płaskie i obejmujące.", "Ugniatanie chwytem przesuwanym („falą”) i okrężne.", "Rozcieranie spiralne i podłużne.", "Zruszanie i wałkowanie."],
        correctAnswer: "Ugniatanie chwytem przesuwanym („falą”) i okrężne."
    },
    {
        question: "Jaki chwyt ugniatania wykonuje się przy dużej ilości tkanki tłuszczowej?",
        answers: ["Wałkowanie.", "Zruszanie.", "Zwijanie.", "Ugniatanie okrężne."],
        correctAnswer: "Zwijanie."
    },
    {
        question: "Jaki chwyt ugniatania stosuje się w okolicach, gdzie trudno jest chwycić mięśnie (np. przykręgosłupowe)?",
        answers: ["Wałkowanie.", "Zruszanie.", "Zwijanie.", "Ugniatanie chwytem przesuwanym."],
        correctAnswer: "Zruszanie."
    },
    {
        question: "Jaka technika oddziaływuje silnie na układ autonomiczny i składa się z przyłożenia, ucisku, wyważenia, powrotu i uniesienia opuszek palców?",
        answers: ["Głaskanie powierzchowne.", "Rozcieranie poprzeczne.", "Zruszanie.", "Oklepywanie wolne."],
        correctAnswer: "Zruszanie."
    },
    {
        question: "Jaki procent masażu sportowego stanowi ugniatanie?",
        answers: ["Około 40%.", "Około 60%.", "Około 20%.", "Około 10%."],
        correctAnswer: "Około 60%."
    },
    {
        question: "Jakich ruchów nie wykonuje się w czasie ugniatania?",
        answers: ["Unoszenia.", "Przyłożenia.", "Szarpań i szczypań.", "Uciskania."],
        correctAnswer: "Szarpań i szczypań."
    },
    {
        question: "W jakim kierunku wykonuje się ugniatanie wzdłuż naczyń krwionośnych?",
        answers: ["Od serca.", "W kierunku do serca.", "W poprzek.", "Tylko wzdłuż."],
        correctAnswer: "W kierunku do serca."
    },
    {
        question: "W jakim kierunku wykonuje się ugniatanie na kończynach?",
        answers: ["Od przyczepu bliższego do dalszego.", "Od dalszego do bliższego szczytu mięśnia.", "Poprzecznie do naczyń.", "We wszystkich kierunkach."],
        correctAnswer: "Od dalszego do bliższego szczytu mięśnia."
    },
    {
        question: "Jeden z celów ugniatania to intensywne pobudzenie:",
        answers: ["OUN.", "Skóry.", "Mięśni.", "Żył."],
        correctAnswer: "Mięśni."
    },
    {
        question: "Na co działa ugniatanie, powodując uregulowanie do fizjologicznego napięcia mięśniowego?",
        answers: ["Na zakończenia nerwów czuciowych skóry.", "Na receptory czucia głębokiego.", "Na zakończenia nerwów ruchowych w skórze.", "Na naskórek."],
        correctAnswer: "Na receptory czucia głębokiego."
    },
    {
        question: "Co powoduje ugniatanie w kontekście przyspieszenia regeneracji mięśni?",
        answers: ["Zwiększa ból.", "Przyspiesza ogólną regenerację mięśni po intensywnym wysiłku fizycznym.", "Opóźnia regenerację.", "Obniża temperaturę."],
        correctAnswer: "Przyspiesza ogólną regenerację mięśni po intensywnym wysiłku fizycznym."
    },
    {
        question: "Ugniatanie stymuluje procesy wymiany:",
        answers: ["Tkanki tłuszczowej.", "Wody.", "Tlenu i dwutlenku węgla w mięśniach.", "Łusek naskórka."],
        correctAnswer: "Tlenu i dwutlenku węgla w mięśniach."
    },
    {
        question: "**WYCISKANIE** to technika podobna do:",
        answers: ["Głaskania głębokiego.", "Ugniatania.", "Oklepywania.", "Roztrząsania."],
        correctAnswer: "Głaskania głębokiego."
    },
    {
        question: "Gdzie wyciskanie jest wykorzystywane w masażu leczniczym?",
        answers: ["W leczeniu przykurczy.", "W tzw. drenażu limfy.", "W celu pobudzenia OUN.", "Wyłącznie w masażu sportowym."],
        correctAnswer: "W tzw. drenażu limfy."
    },
    {
        question: "Jakie jest działanie wyciskania na naczynia żylne i chłonne?",
        answers: ["Powoduje zwężenie.", "Przepycha krew w naczyniach żylnych i chłonnych w kierunku serca.", "Wstrzymuje przepływ.", "Obniża ciśnienie."],
        correctAnswer: "Przepycha krew w naczyniach żylnych i chłonnych w kierunku serca."
    },
    {
        question: "Jeden z celów wyciskania to ułatwienie dopływu do tkanek:",
        answers: ["Płynu wysiękowego.", "Krwi utlenionej.", "Dwutlenku węgla.", "Płynów międzytkankowych."],
        correctAnswer: "Krwi utlenionej."
    },
    {
        question: "Na jakie receptory nerwowe działa wyciskanie?",
        answers: ["Tylko na skórze.", "Znajdujące się w tkance podskórnej, a także w obwodowych warstwach mięśni i ścięgien.", "Wyłącznie na OUN.", "Na receptory ścięgien."],
        correctAnswer: "Znajdujące się w tkance podskórnej, a także w obwodowych warstwach mięśni i ścięgien."
    },
    {
        question: "**OKLEPYWANIE** to seria uderzeń o jakiej charakterystyce?",
        answers: ["Wolnych i głębokich.", "Kolisto-posuwistych.", "Energicznych uderzeń następujących jedno po drugim, bardzo szybko.", "Pulsacyjnych i jednostajnych."],
        correctAnswer: "Energicznych uderzeń następujących jedno po drugim, bardzo szybko."
    },
    {
        question: "Jaka jest istota oklepywania dotycząca kontaktu ręki masażysty?",
        answers: ["Kontakt musi być długi.", "Kontakt musi być jak najkrótszy, a siła rozłożona równomiernie.", "Kontakt ma być delikatny.", "Ręka ma się ślizgać."],
        correctAnswer: "Kontakt musi być jak najkrótszy, a siła rozłożona równomiernie."
    },
    {
        question: "Oklepywanie należy do tzw. techniki:",
        answers: ["Miękkiej.", "Twardej.", "Pulsacyjnej.", "Uspokajającej."],
        correctAnswer: "Twardej."
    },
    {
        question: "Kiedy oklepywanie jest przeciwwskazane (podaj jeden przykład)?",
        answers: ["W przypadku skrajnej bolesności.", "W kruchości ścian naczyń krwionośnych, żylakach lub spastyczności.", "W celu silnego przekrwienia.", "W masażu sportowym."],
        correctAnswer: "W kruchości ścian naczyń krwionośnych, żylakach lub spastyczności."
    },
    {
        question: "W jakiej chorobie oklepywanie jest przeciwwskazane?",
        answers: ["W osteoporozie.", "W artrozach.", "W zrostach pourazowych.", "W przykurczach mięśniowych (po stronie przykurczonej w skoliozach)."],
        correctAnswer: "W osteoporozie."
    },
    {
        question: "Kiedy stosuje się oklepywanie?",
        answers: ["Gdy chcemy obniżyć napięcie mięśniowe.", "Gdy chcemy doprowadzić do silnego przekrwienia masowanej części ciała.", "Gdy masaż ogranicza się tylko do głaskania.", "W drenażu limfy."],
        correctAnswer: "Gdy chcemy doprowadzić do silnego przekrwienia masowanej części ciała."
    },
    {
        question: "Jakie jest tempo wykonywania **szybkiego** oklepywania?",
        answers: ["100-120 uderzeń / min.", "250-300 uderzeń / min.", "40-50 ruchów / min.", "60-100 ruchów / min."],
        correctAnswer: "250-300 uderzeń / min."
    },
    {
        question: "Jaki jest jeden z celów oklepywania?",
        answers: ["Zmniejszenie tkanki tłuszczowej.", "Pobudzenie mięśni gładkich i poprzecznie prążkowanych do skurczu.", "Obniżenie temperatury.", "Zwolnienie tętna."],
        correctAnswer: "Pobudzenie mięśni gładkich i poprzecznie prążkowanych do skurczu."
    },
    {
        question: "Jak oklepywanie wykorzystuje się w chorobach układu oddechowego?",
        answers: ["Do zwiększenia pobudliwości OUN.", "W celu oderwania wydzieliny zalegającej w płucach.", "Do zwężenia naczyń krwionośnych.", "Do obniżenia temperatury tkanek."],
        correctAnswer: "W celu oderwania wydzieliny zalegającej w płucach."
    },
    {
        question: "Jaki jest wpływ **słabego oklepywania** na naczynia krwionośne?",
        answers: ["Rozszerza naczynia.", "Zwęża naczynia krwionośne, zwalnia tętno.", "Nie ma wpływu.", "Powoduje silne przekrwienie."],
        correctAnswer: "Zwęża naczynia krwionośne, zwalnia tętno."
    },
    {
        question: "Jakie jest działanie **lekkiego oklepywania** na ośrodkowy układ nerwowy?",
        answers: ["Działa pobudzająco.", "Działa uspokajająco i znieczulająco.", "Hamuje lub znosi reakcje.", "Zwiększa pobudliwość."],
        correctAnswer: "Działa uspokajająco i znieczulająco."
    },
    {
        question: "Jaki jest efekt **bardzo silnego oklepywania** na zdrowe nerwy obwodowe?",
        answers: ["Pobudza.", "Obniża działanie nerwów.", "Hamuje działanie nerwów.", "Uspokaja."],
        correctAnswer: "Hamuje działanie nerwów."
    },
    {
        question: "**WIBRACJA** to technika polegająca na przekazywaniu jakich drgań?",
        answers: ["O dużej amplitudzie i małej częstotliwości.", "O małej amplitudzie i znacznej częstotliwości.", "Tylko drgań akustycznych.", "Drgań prostolinijnych."],
        correctAnswer: "O małej amplitudzie i znacznej częstotliwości."
    },
    {
        question: "Jaka forma wibracji jest trudna i męcząca, ale daje lepsze możliwości wyczucia głębokości drgań?",
        answers: ["Wibracja aparatem.", "Wibracja aquawibronem.", "Wibracja ręczna.", "Wibracja mechaniczna."],
        correctAnswer: "Wibracja ręczna."
    },
    {
        question: "W jakim kierunku wykonuje się ruchy w czasie wibracji ręcznej?",
        answers: ["Góra-dół.", "Na boki.", "Kolisto-posuwiste.", "Spiralnie."],
        correctAnswer: "Góra-dół."
    },
    {
        question: "Jaki rodzaj wibracji wykonuje się wzdłuż przebiegu nerwu, włókien mięśniowych, naczyń obwodowych?",
        answers: ["Stabilna.", "Punktowa.", "Labilna.", "Poprzeczna."],
        correctAnswer: "Labilna."
    },
    {
        question: "Gdzie najczęściej stosowana jest wibracja labilna?",
        answers: ["Na stawach.", "Wzdłuż kręgosłupa.", "Na punktach bolesnych.", "Na klatce piersiowej."],
        correctAnswer: "Wzdłuż kręgosłupa."
    },
    {
        question: "W jakim celu stosuje się wibrację stabilną?",
        answers: ["Wzdłuż przebiegu nerwu.", "Na punkty bolesne, w miejscu wyjścia nerwu obwodowego.", "Do rozluźnienia napiętych mięśni.", "Do zwiększenia napięcia mięśniowego."],
        correctAnswer: "Na punkty bolesne, w miejscu wyjścia nerwu obwodowego."
    },
    {
        question: "Jeden z celów wibracji labilnej to:",
        answers: ["Obniżenie progu pobudliwości nerwowej.", "Obniża napięcie mięśniowe i normalizuje napięcie tkanek.", "Działanie przeciwbólowe.", "Zwiększenie napięcia naczyń krwionośnych."],
        correctAnswer: "Obniża napięcie mięśniowe i normalizuje napięcie tkanek."
    },
    {
        question: "Jaki jest jeden z efektów wibracji punktowej?",
        answers: ["Zwiększa napięcie mięśniowe.", "Zwiększa próg pobudliwości nerwowej.", "Działanie przeciwbólowe.", "Zwalnia tętno."],
        correctAnswer: "Działanie przeciwbólowe."
    },
    {
        question: "Jaki jest efekt **silnej wibracji**?",
        answers: ["Działanie uspokajające.", "Działanie pobudzające.", "Obniżenie napięcia mięśniowego.", "Zmniejszenie obrzęków."],
        correctAnswer: "Działanie pobudzające."
    },
    {
        question: "**WSTRZĄSANIE** to technika polegająca na przekazywaniu jakich drgań?",
        answers: ["O małej amplitudzie i znacznej częstotliwości.", "O znacznej amplitudzie i niedużej częstotliwości.", "Tylko drgań mechanicznych góra-dół.", "Drgań pulsacyjnych."],
        correctAnswer: "O znacznej amplitudzie i niedużej częstotliwości."
    },
    {
        question: "Kiedy stosowana jest technika wstrząsania?",
        answers: ["Tylko na początku masażu.", "Na zakończenie masażu lub między techniką ugniatania a głaskaniem.", "Tylko na stawach.", "W trakcie rozcierania."],
        correctAnswer: "Na zakończenie masażu lub między techniką ugniatania a głaskaniem."
    },
    {
        question: "Jaki efekt osiąga się przez **wstrząsanie całą kończyną**?",
        answers: ["Głęboki.", "Bezpośredni.", "Powierzchowny – poprzez działanie pośrednie.", "Labilny."],
        correctAnswer: "Powierzchowny – poprzez działanie pośrednie."
    },
    {
        question: "Jaki jest jeden z celów wstrząsania?",
        answers: ["Wzrost napięcia mięśniowego.", "Obniżenie napięcia mięśniowego i rozluźnienie aparatu więzadłowo-torebkowego.", "Zwiększenie pobudliwości OUN.", "Zwiększenie kurczliwości mięśni."],
        correctAnswer: "Obniżenie napięcia mięśniowego i rozluźnienie aparatu więzadłowo-torebkowego."
    },
    {
        question: "W chorobach układu oddechowego, wstrząsanie klatką piersiową ma na celu:",
        answers: ["Zwolnienie ruchów oddechowych.", "Ułatwienie wydzielania płynu zalegającego płynu wysiękowego w płucach.", "Pobudzenie OUN.", "Zwiększenie krążenia tętniczego."],
        correctAnswer: "Ułatwienie wydzielania płynu zalegającego płynu wysiękowego w płucach."
    },
    {
        question: "Jakie jest działanie **silnego** (energicznego, szybkiego) wstrząsania na OUN?",
        answers: ["Obniżenie pobudliwości.", "Wzmożenie pobudliwości.", "Brak wpływu.", "Działanie uspokajające."],
        correctAnswer: "Wzmożenie pobudliwości."
    },
    {
        question: "Jaka technika jest sprężyście odkształcająca tkankę łączną?",
        answers: ["Głaskanie.", "Rozcieranie.", "Ugniatanie.", "Wyciskanie."],
        correctAnswer: "Rozcieranie."
    },
    {
        question: "Jaka technika jest sprężyście odkształcająca brzuśce mięśnia?",
        answers: ["Głaskanie.", "Rozcieranie.", "Ugniatanie.", "Oklepywanie."],
        correctAnswer: "Ugniatanie."
    },
    {
        question: "Głaskanie jest techniką odkształcającą sprężyście:",
        answers: ["Tkankę łączną.", "Naskórek.", "Brzuśce mięśni.", "Torebki stawowe."],
        correctAnswer: "Naskórek."
    },
    {
        question: "Częste określenie reakcji organizmu na masaż to:",
        answers: ["Zastój.", "Odczyn.", "Przykurcz.", "Spastyczność."],
        correctAnswer: "Odczyn."
    },
    {
        question: "Jaki z wymienionych czynników nie jest wymieniony jako wpływający na reakcje masażu?",
        answers: ["Charakter osoby masowanej.", "Pora roku.", "Typ gruczołu łojowego.", "Jednostka chorobowa."],
        correctAnswer: "Typ gruczołu łojowego."
    },
    {
        question: "Głaskanie głębokie różni się od powierzchownego tym, że:",
        answers: ["Ma mniejsze tempo i siłę ucisku.", "Ma większe tempo i siłę ucisku.", "Jest zawsze wykonywane oburącz.", "Wykonuje się je w poprzek włókien."],
        correctAnswer: "Ma większe tempo i siłę ucisku."
    },
    {
        question: "Ręka w czasie głaskania powinna być:",
        answers: ["Napięta.", "Rozluźniona, aby mogła dostosować się do kształtu odcinka masowanego.", "Sztywna.", "Zawsze płaska."],
        correctAnswer: "Rozluźniona, aby mogła dostosować się do kształtu odcinka masowanego."
    },
    {
        question: "Głaskanie powierzchowne powoduje ułatwienie pracy gruczołów potowych i łojowych poprzez usunięcie:",
        answers: ["Płynów międzytkankowych.", "Zrogowaciałych łusek naskórka.", "Komórek tłuszczowych.", "Krwiaków."],
        correctAnswer: "Zrogowaciałych łusek naskórka."
    },
    {
        question: "Jaki jest cel głaskania powierzchownego związany z obrzękami i krwiakami?",
        answers: ["Wzmożenie ich.", "Szybsze odprowadzenie ewentualnych obrzęków i krwiaków.", "Nie ma wpływu.", "Wywołanie zastoju."],
        correctAnswer: "Szybsze odprowadzenie ewentualnych obrzęków i krwiaków."
    },
    {
        question: "Głaskanie głębokie nieznacznie podnosi:",
        answers: ["Tętno.", "Kurczliwość mięśni.", "Temperaturę skóry.", "Ciśnienie."],
        correctAnswer: "Temperaturę skóry."
    },
    {
        question: "Głaskanie powoduje zwiększenie:",
        answers: ["Wzrostu.", "Kurczliwości mięśni.", "Temperatury o 5°.", "Ciśnienia ujemnego."],
        correctAnswer: "Kurczliwości mięśni."
    },
    {
        question: "Lekkie głaskanie u chorych z niedowładami i porażeniami pochodzenia OUN ma na celu:",
        answers: ["Zwiększenie pobudliwości komórek.", "Obniżenie pobudliwości komórek ruchowych rdzenia kręgowego.", "Silne przekrwienie.", "Wywołanie skurczu."],
        correctAnswer: "Obniżenie pobudliwości komórek ruchowych rdzenia kręgowego."
    },
    {
        question: "Jaki efekt powoduje rozcieranie poprzez utworzenie fałdu skórnego?",
        answers: ["Rozciąganie i rozcieranie tkanek.", "Zwężanie naczyń.", "Hamowanie OUN.", "Wywołanie zrostów."],
        correctAnswer: "Rozciąganie i rozcieranie tkanek."
    },
    {
        question: "Jaki jest jeden z celów rozcierania związany z hartowaniem tkanek?",
        answers: ["Powoduje otarcia.", "Zapobiega otarciom i odleżynom (np. po amputacjach).", "Zwiększa ból.", "Wywiera działanie drażniące."],
        correctAnswer: "Zapobiega otarciom i odleżynom (np. po amputacjach)."
    },
    {
        question: "Jak ugniatanie wpływa na płyny międzytkankowe?",
        answers: ["Hamuje ruch płynów.", "Pobudza włókna mięśniowe do skurczu, które powodują szybszy ruch płynów międzytkankowych.", "Powoduje zastój.", "Wchłania je o 16-58%."],
        correctAnswer: "Pobudza włókna mięśniowe do skurczu, które powodują szybszy ruch płynów międzytkankowych."
    },
    {
        question: "Jak ugniatanie działa na blizny?",
        answers: ["Zwiększa ich napięcie.", "Zmniejsza napięcie blizn.", "Nie ma wpływu.", "Powoduje zrosty."],
        correctAnswer: "Zmniejsza napięcie blizn."
    },
    {
        question: "Wyciskanie wykonuje się ruchami o charakterze:",
        answers: ["Kolisto-posuwistym.", "Prostolinijnym, wzdłuż włókien mięśniowych.", "Wibracyjnym.", "Tylko pulsacyjnym."],
        correctAnswer: "Prostolinijnym, wzdłuż włókien mięśniowych."
    },
    {
        question: "Wyciskanie działa pobudzająco na:",
        answers: ["Tkankę łączną.", "Tylko skórę.", "Ośrodkowy Układ Nerwowy (OUN).", "Gruczoły potowe."],
        correctAnswer: "Ośrodkowy Układ Nerwowy (OUN)."
    },
    {
        question: "Jaki jest jeden z celów wyciskania związany z produktami przemiany materii?",
        answers: ["Zatrzymanie produktów.", "Szybsze odprowadzenie produktów przemiany materii.", "Zwiększenie ich wytwarzania.", "Spowolnienie metabolizmu."],
        correctAnswer: "Szybsze odprowadzenie produktów przemiany materii."
    },
    {
        question: "W oklepywaniu uderzenie powinno być:",
        answers: ["Tępe i długie.", "Sprężyste, krótkie, wykonane tak aby nie wywoływało bólu i siniaków.", "Wyłącznie silne.", "Zawsze wolne."],
        correctAnswer: "Sprężyste, krótkie, wykonane tak aby nie wywoływało bólu i siniaków."
    },
    {
        question: "Jakie jest tempo wykonywania **wolnego** oklepywania?",
        answers: ["250-300 uderzeń / min.", "100-120 uderzeń / min.", "40-50 ruchów / min.", "Poniżej 20 uderzeń / min."],
        correctAnswer: "100-120 uderzeń / min."
    },
    {
        question: "Gdy ruchy oklepywania są wykonywane przez stawy nadgarstkowe przy unieruchomionych łokciowych i barkowych, siła uderzenia jest:",
        answers: ["Duża.", "Maksymalna.", "Lekka.", "Pulsacyjna."],
        correctAnswer: "Lekka."
    },
    {
        question: "Jaki jest wpływ **silnego oklepywania** na naczynia krwionośne?",
        answers: ["Zwęża naczynia.", "Rozszerza naczynia krwionośne.", "Nie ma wpływu.", "Wywołuje zastój."],
        correctAnswer: "Rozszerza naczynia krwionośne."
    },
    {
        question: "Jaki jest wpływ **silnego oklepywania** na ośrodkowy układ nerwowy?",
        answers: ["Działa uspokajająco.", "Działa pobudzająco.", "Hamuje reakcje.", "Znieczula."],
        correctAnswer: "Działa pobudzająco."
    },
    {
        question: "Jaki jest wpływ **lekkiego oklepywania** na zdrowe nerwy obwodowe?",
        answers: ["Hamuje.", "Pobudza.", "Obniża działanie nerwów.", "Uspokaja."],
        correctAnswer: "Pobudza."
    },
    {
        question: "Wibracja wywołuje odczyn pośredni objawiający się:",
        answers: ["Rozluźnieniem napięcia.", "Zwiększeniem napięcia naczyń krwionośnych, zwolnieniem tętna, wzrostem ciśnienia krwi.", "Obniżeniem ciśnienia.", "Rozszerzeniem naczyń."],
        correctAnswer: "Zwiększeniem napięcia naczyń krwionośnych, zwolnieniem tętna, wzrostem ciśnienia krwi."
    },
    {
        question: "Wstrząsanie, wykonywane bezpośrednio dłonią masażysty, daje wpływ:",
        answers: ["Powierzchowny.", "Pośredni.", "Głęboki – poprzez działanie bezpośrednie.", "Troficzny."],
        correctAnswer: "Głęboki – poprzez działanie bezpośrednie."
    },
    {
        question: "W jakim kierunku wykonuje się ruch wstrząsania dłonią masażysty?",
        answers: ["Podłużnie do włókien mięśniowych.", "Poprzecznie do włókien mięśniowych.", "Spiralnie.", "Prostolinijnie w kierunku serca."],
        correctAnswer: "Poprzecznie do włókien mięśniowych."
    },
    {
        question: "Jaki jest wpływ **słabego wstrząsania** na OUN?",
        answers: ["Wzmożenie pobudliwości.", "Obniżenie pobudliwości OUN.", "Brak wpływu.", "Wyłącznie działanie znieczulające."],
        correctAnswer: "Obniżenie pobudliwości OUN."
    },
    {
        question: "Ile podstawowych technik wyróżnia się w masażu klasycznym?",
        answers: ["5.", "6.", "7.", "8."],
        correctAnswer: "8."
    },
    {
        question: "Wymień technikę wymienioną w tekście, której cel to likwidacja bliznowców.",
        answers: ["Głaskanie powierzchowne.", "Oklepywanie wolne.", "Rozcieranie.", "Wibracja stabilna."],
        correctAnswer: "Rozcieranie."
    },
    {
        question: "Wymień technikę, która ma na celu przyspieszenie ogólnej regeneracji mięśni po intensywnym wysiłku fizycznym.",
        answers: ["Głaskanie głębokie.", "Rozcieranie spiralne.", "Ugniatanie.", "Wstrząsanie."],
        correctAnswer: "Ugniatanie."
    },
    {
        question: "Technika Ugniatania jest wykonywana od:",
        answers: ["Przyczepu bliższego do dalszego.", "Przyczepu dalszego do bliższego.", "Góry do dołu.", "Poprzecznie do przebiegu naczyń."],
        correctAnswer: "Przyczepu dalszego do bliższego."
    },
    {
        question: "Jaka technika powoduje zaczerwienienie, dając lekkie przekrwienie?",
        answers: ["Energiczne głaskanie.", "Lekkie oklepywanie.", "Wstrząsanie słabe.", "Rozcieranie podłużne."],
        correctAnswer: "Energiczne głaskanie."
    },
    {
        question: "Jaki z chwytów ugniatania wykonuje się na kończynach (zwłaszcza ramię i udo)?",
        answers: ["Zwijanie.", "Zruszanie.", "Wałkowanie.", "Ugniatanie okrężne."],
        correctAnswer: "Wałkowanie."
    },
    {
        question: "Jaki jest efekt Wałkowania na bardzo napięte mięśnie?",
        answers: ["Powoduje skurcz.", "Powoduje rozluźnienie.", "Nie ma wpływu.", "Wywołuje ból."],
        correctAnswer: "Powoduje rozluźnienie."
    },
    {
        question: "Jeden z celów głaskania głębokiego to pobudzenie funkcji gruczołów:",
        answers: ["Potowych i łojowych.", "Dokrewnych.", "Tylko potowych.", "Tylko łojowych."],
        correctAnswer: "Potowych i łojowych."
    },
    {
        question: "W masażu sportowym rozcieranie ma zastosowanie przy:",
        answers: ["Regeneracji po wysiłku.", "Rozgrzewce stawów i mięśni.", "Hartowaniu tkanek.", "Likwidacji blizn."],
        correctAnswer: "Rozgrzewce stawów i mięśni."
    },
    {
        question: "Rozcieranie **powierzchowne** jest określane jako:",
        answers: ["Drażniące.", "Tonizujące.", "Mobilizujące.", "Poprzeczne."],
        correctAnswer: "Tonizujące."
    },
    {
        question: "Rozcieranie poprawia napięcie:",
        answers: ["Mięśni.", "Powięzi mięśniowej.", "Skóry.", "Torebek stawowych."],
        correctAnswer: "Powięzi mięśniowej."
    },
    {
        question: "Rozcieranie stosuje się na okolice stawów w artrozach, czyli:",
        answers: ["Ograniczeniach ruchomości.", "Zmianach zwyrodnieniowo-wytwórczych stawów.", "Skrajnej bolesności.", "Ostrych stanach zapalnych."],
        correctAnswer: "Zmianach zwyrodnieniowo-wytwórczych stawów."
    },
    {
        question: "Masaż wywołuje w organizmie liczne zmiany i reakcje o charakterze:",
        answers: ["Wyłącznie miejscowym.", "Wyłącznie ogólnym.", "Miejscowym i ogólnym.", "Tylko odruchowym."],
        correctAnswer: "Miejscowym i ogólnym."
    },
    {
        question: "Głaskanie jest techniką:",
        answers: ["Tylko powierzchowną.", "Tylko głęboką.", "Powierzchowną i głęboką.", "Wyłącznie sprężystą."],
        correctAnswer: "Powierzchowną i głęboką."
    },
    {
        question: "Głaskanie służy do rozprowadzenia:",
        answers: ["Płynów międzytkankowych.", "Talku, żelu, maści itp.", "Krwi.", "Limfy."],
        correctAnswer: "Talku, żelu, maści itp."
    },
    {
        question: "Po głaskaniu skóra staje się:",
        answers: ["Szorstka.", "Gładka i elastyczna.", "Ciepła.", "Napięta."],
        correctAnswer: "Gładka i elastyczna."
    },
    {
        question: "Głaskanie powierzchowne przyczynia się do poprawy funkcji naczynioruchowej naczyń skórnych. Nazywa się to:",
        answers: ["Wazomotoryczną funkcją.", "Troficznym działaniem.", "Tonizującym efektem.", "Działaniem odruchowym."],
        correctAnswer: "Wazomotoryczną funkcją."
    },
    {
        question: "Głaskanie głębokie przyspiesza wchłanianie:",
        answers: ["Wody.", "Krwiaków.", "Zrogowaciałego naskórka.", "Talku."],
        correctAnswer: "Krwiaków."
    },
    {
        question: "Częstotliwość wibracji stabilnej na punktach bolesnych?",
        answers: ["2-3 min.", "5 – 20 s.", "1 min.", "Powyżej 30 s."],
        correctAnswer: "5 – 20 s."
    },
    {
        question: "Jaki jest efekt wibracji **słabej**?",
        answers: ["Działanie pobudzające.", "Działanie uspokajające.", "Zwiększenie ciśnienia krwi.", "Zwężenie naczyń krwionośnych."],
        correctAnswer: "Działanie uspokajające."
    },
    {
        question: "Wstrząsanie, wykonywane bezpośrednio dłonią masażysty, daje wpływ:",
        answers: ["Powierzchowny.", "Pośredni.", "Głęboki – poprzez działanie bezpośrednie.", "Troficzny."],
        correctAnswer: "Głęboki – poprzez działanie bezpośrednie."
    },
    {
        question: "W jakim kierunku wykonuje się ruch wstrząsania dłonią masażysty?",
        answers: ["Podłużnie do włókien mięśniowych.", "Poprzecznie do włókien mięśniowych.", "Spiralnie.", "Prostolinijnie w kierunku serca."],
        correctAnswer: "Poprzecznie do włókien mięśniowych."
    },
    {
        question: "Jaki jest wpływ **słabego wstrząsania** na OUN?",
        answers: ["Wzmożenie pobudliwości.", "Obniżenie pobudliwości OUN.", "Brak wpływu.", "Wyłącznie działanie znieczulające."],
        correctAnswer: "Obniżenie pobudliwości OUN."
    },
    {
        question: "Ile podstawowych technik wyróżnia się w masażu klasycznym?",
        answers: ["5.", "6.", "7.", "8."],
        correctAnswer: "8."
    },
    {
        question: "Wymień technikę wymienioną w tekście, której cel to likwidacja bliznowców.",
        answers: ["Głaskanie powierzchowne.", "Oklepywanie wolne.", "Rozcieranie.", "Wibracja stabilna."],
        correctAnswer: "Rozcieranie."
    },
    {
        question: "Wymień technikę, która ma na celu przyspieszenie ogólnej regeneracji mięśni po intensywnym wysiłku fizycznym.",
        answers: ["Głaskanie głębokie.", "Rozcieranie spiralne.", "Ugniatanie.", "Wstrząsanie."],
        correctAnswer: "Ugniatanie."
    },
    {
        question: "Technika Ugniatania jest wykonywana od:",
        answers: ["Przyczepu bliższego do dalszego.", "Przyczepu dalszego do bliższego.", "Góry do dołu.", "Poprzecznie do przebiegu naczyń."],
        correctAnswer: "Przyczepu dalszego do bliższego."
    },
    {
        question: "Jaka technika powoduje zaczerwienienie, dając lekkie przekrwienie?",
        answers: ["Energiczne głaskanie.", "Lekkie oklepywanie.", "Wstrząsanie słabe.", "Rozcieranie podłużne."],
        correctAnswer: "Energiczne głaskanie."
    },
    {
        question: "Jaki z chwytów ugniatania wykonuje się na kończynach (zwłaszcza ramię i udo)?",
        answers: ["Zwijanie.", "Zruszanie.", "Wałkowanie.", "Ugniatanie okrężne."],
        correctAnswer: "Wałkowanie."
    },
    {
        question: "Jaki jest efekt Wałkowania na bardzo napięte mięśnie?",
        answers: ["Powoduje skurcz.", "Powoduje rozluźnienie.", "Nie ma wpływu.", "Wywołuje ból."],
        correctAnswer: "Powoduje rozluźnienie."
    },
    {
        question: "Jeden z celów głaskania głębokiego to pobudzenie funkcji gruczołów:",
        answers: ["Potowych i łojowych.", "Dokrewnych.", "Tylko potowych.", "Tylko łojowych."],
        correctAnswer: "Potowych i łojowych."
    },
    {
        question: "W masażu sportowym rozcieranie ma zastosowanie przy:",
        answers: ["Regeneracji po wysiłku.", "Rozgrzewce stawów i mięśni.", "Hartowaniu tkanek.", "Likwidacji blizn."],
        correctAnswer: "Rozgrzewce stawów i mięśni."
    },
    {
        question: "Rozcieranie **powierzchowne** jest określane jako:",
        answers: ["Drażniące.", "Tonizujące.", "Mobilizujące.", "Poprzeczne."],
        correctAnswer: "Tonizujące."
    },
    {
        question: "Rozcieranie poprawia napięcie:",
        answers: ["Mięśni.", "Powięzi mięśniowej.", "Skóry.", "Torebek stawowych."],
        correctAnswer: "Powięzi mięśniowej."
    },
    {
        question: "Rozcieranie stosuje się na okolice stawów w artrozach, czyli:",
        answers: ["Ograniczeniach ruchomości.", "Zmianach zwyrodnieniowo-wytwórczych stawów.", "Skrajnej bolesności.", "Ostrych stanach zapalnych."],
        correctAnswer: "Zmianach zwyrodnieniowo-wytwórczych stawów."
    },
    {
        question: "Masaż wywołuje w organizmie liczne zmiany i reakcje o charakterze:",
        answers: ["Wyłącznie miejscowym.", "Wyłącznie ogólnym.", "Miejscowym i ogólnym.", "Tylko odruchowym."],
        correctAnswer: "Miejscowym i ogólnym."
    },
    {
        question: "Głaskanie jest techniką:",
        answers: ["Tylko powierzchowną.", "Tylko głęboką.", "Powierzchowną i głęboką.", "Wyłącznie sprężystą."],
        correctAnswer: "Powierzchowną i głęboką."
    },
    {
        question: "Głaskanie służy do rozprowadzenia:",
        answers: ["Płynów międzytkankowych.", "Talku, żelu, maści itp.", "Krwi.", "Limfy."],
        correctAnswer: "Talku, żelu, maści itp."
    },
    {
        question: "Po głaskaniu skóra staje się:",
        answers: ["Szorstka.", "Gładka i elastyczna.", "Ciepła.", "Napięta."],
        correctAnswer: "Gładka i elastyczna."
    },
    {
        question: "Głaskanie powierzchowne przyczynia się do poprawy funkcji naczynioruchowej naczyń skórnych. Nazywa się to:",
        answers: ["Wazomotoryczną funkcją.", "Troficznym działaniem.", "Tonizującym efektem.", "Działaniem odruchowym."],
        correctAnswer: "Wazomotoryczną funkcją."
    },
    {
        question: "Głaskanie głębokie przyspiesza wchłanianie:",
        answers: ["Wody.", "Krwiaków.", "Zrogowaciałego naskórka.", "Talku."],
        correctAnswer: "Krwiaków."
    },
    {
        question: "Jak długo wykonuje się wibrację stabilną na punktach bolesnych?",
        answers: ["2-3 min.", "5 – 20 s.", "1 min.", "Powyżej 30 s."],
        correctAnswer: "5 – 20 s."
    },
    {
        question: "Jaki jest efekt wibracji **słabej**?",
        answers: ["Działanie pobudzające.", "Działanie uspokajające.", "Zwiększenie ciśnienia krwi.", "Zwężenie naczyń krwionośnych."],
        correctAnswer: "Działanie uspokajające."
    },
    {
        question: "Wstrząsanie, jako cel, ma usprawnianie krążenia:",
        answers: ["Płucnego.", "Obwodowego.", "Wrotnego.", "Tylko tętniczego."],
        correctAnswer: "Obwodowego."
    },
    {
        question: "Wstrząsanie ma na celu aktywację przepływu krwi, a szczególnie:",
        answers: ["Żył.", "Limfy.", "Tętnic.", "Płynów wewnątrzkomórkowych."],
        correctAnswer: "Limfy."
    },
    {
        question: "Wyciskanie jest wykonywane ruchami:",
        answers: ["Tylko jednostajnymi.", "Tylko pulsacyjnymi.", "Jednostajnymi lub pulsacyjnymi.", "Kolisto-posuwistymi."],
        correctAnswer: "Jednostajnymi lub pulsacyjnymi."
    },
    {
        question: "Wyciskanie może być wykonywane:",
        answers: ["Tylko całą dłonią.", "Tylko kciukiem.", "Kciukiem lub całą dłonią obejmującym chwytem oraz wszystkimi palcami.", "Tylko opuszkami palców."],
        correctAnswer: "Kciukiem lub całą dłonią obejmującym chwytem oraz wszystkimi palcami."
    },
    {
        question: "Wyciskanie działa na:",
        answers: ["Tylko skórę.", "Skórę i tkanki głębiej położone.", "Wyłącznie kości.", "Tylko stawy."],
        correctAnswer: "Skórę i tkanki głębiej położone."
    },
    {
        question: "Oklepywanie jest przeciwwskazane w przypadku wzmożonego:",
        answers: ["Ciśnienia krwi.", "Napięcia mięśniowego.", "Krążenia.", "Odżywienia tkanek."],
        correctAnswer: "Napięcia mięśniowego."
    },
    {
        question: "W jakim stanie u chorych mięśnie są przykurczone (przeciwwskazanie do oklepywania)?",
        answers: ["Skoliozy.", "Przykurcze mięśniowe.", "Osteoporoza.", "Dyskopatia."],
        correctAnswer: "Przykurcze mięśniowe."
    },
    {
        question: "Oklepywanie ma wpływ na tkankę tłuszczową, ponieważ przyspiesza:",
        answers: ["Wzrost komórek.", "Przemianę materii, co prowadzi do jej zmniejszenia.", "Krążenie tętnicze.", "Wchłanianie krwiaków."],
        correctAnswer: "Przemianę materii, co prowadzi do jej zmniejszenia."
    },
    {
        question: "Oklepywanie przyczynia się do podwyższenia:",
        answers: ["Płynów międzytkankowych.", "Temperatury tkanek.", "Pobudliwości OUN.", "Ciśnienia żylnego."],
        correctAnswer: "Temperatury tkanek."
    },
    {
        question: "Jakie jest działanie **silnego oklepywania** na chore nerwy obwodowe?",
        answers: ["Uspokajające.", "Pobudzające.", "Hamujące.", "Nie ma wpływu."],
        correctAnswer: "Pobudzające."
    },
    {
        question: "Wibracja jest stosowana w leczeniu:",
        answers: ["Żylaków.", "Ostrego bólu.", "Sztywności karku.", "Przykurczy."],
        correctAnswer: "Sztywności karku."
    },
    {
        question: "Wibracja jest stosowana w leczeniu:",
        answers: ["Dyskopatii.", "Choroby zwyrodnieniowej.", "Zrostów.", "Blizn."],
        correctAnswer: "Choroby zwyrodnieniowej."
    },
    {
        question: "Wstrząsanie, jako cel, ma lepsze rozprowadzenie chłonki w:",
        answers: ["Żyłach.", "Tętnicach.", "Przestrzeniach międzykomórkowych tkanek powierzchownych i głębokich.", "Kanale kręgowym."],
        correctAnswer: "Przestrzeniach międzykomórkowych tkanek powierzchownych i głębokich."
    },
    {
        question: "Głaskanie **obejmujące** to jeden z rodzajów głaskania, obok:",
        answers: ["Głaskania okrężnego.", "Głaskania płaskiego.", "Głaskania falą.", "Głaskania pulsacyjnego."],
        correctAnswer: "Głaskania płaskiego."
    },
    {
        question: "Głaskanie **jednorącz** stosuje się na:",
        answers: ["Duże powierzchnie.", "Małe powierzchnie.", "Całą kończynę.", "Plecy."],
        correctAnswer: "Małe powierzchnie."
    },
    {
        question: "Rozcieranie w masażu sportowym powoduje podwyższenie temperatury okolicy masowanej nawet o:",
        answers: ["1 stop. C", "2 stop. C", "5 stop. C", "10 stop. C"],
        correctAnswer: "$5^{\circ}$."
    },
    {
        question: "Rozcieranie podłużne działa rozluźniająco na receptory:",
        answers: ["Stawów.", "Torebek.", "Ścięgien.", "Naskórka."],
        correctAnswer: "Ścięgien."
    },
    {
        question: "Ugniatanie jest techniką:",
        answers: ["Tylko ucisku.", "Odkształcającą sprężyście tkankę mięśniową.", "Twardą, drażniącą.", "Powierzchowną."],
        correctAnswer: "Odkształcającą sprężyście tkankę mięśniową."
    },
    {
        question: "Jednym z celów Ugniatania jest zwiększenie elastyczności:",
        answers: ["Kości.", "Skóry.", "Tkanki mięśniowej oraz ścięgien.", "Naczyń krwionośnych."],
        correctAnswer: "Tkanki mięśniowej oraz ścięgien."
    },
    {
        question: "Oklepywanie jest przeciwwskazane w przypadku:",
        answers: ["Artrosach.", "Dyskopatiach.", "Skoliozach.", "Przykurczach."],
        correctAnswer: "Dyskopatiach."
    },
    {
        question: "Rozcieranie jest podstawową techniką w leczeniu:",
        answers: ["Blizn.", "Wzmożonego napięcia mięśniowego.", "Zastojów.", "Niedowładów."],
        correctAnswer: "Blizn."
    },
    {
        question: "Masaż klasyczny to oddziaływanie bodźcami:",
        answers: ["Cieplnymi.", "Mechanicznymi.", "Elektrycznymi.", "Chemicznymi."],
        correctAnswer: "Mechanicznymi."
    },
    {
        question: "Co powoduje obniżenie pobudliwości emocjonalnej podczas głaskania powierzchownego?",
        answers: ["Działanie na receptory ciepła.", "Działanie uspokajające na OUN.", "Zwiększenie kurczliwości mięśni.", "Podniesienie temperatury skóry."],
        correctAnswer: "Działanie uspokajające na OUN."
    },
    {
        question: "Głaskanie powierzchowne sprzyja:",
        answers: ["Skurczowi mięśni.", "Rozluźnieniu mięśni.", "Zwiększeniu bólu.", "Wzrostowi tonusu."],
        correctAnswer: "Rozluźnieniu mięśni."
    },
    {
        question: "Ugniatanie nie powinno być zbyt energiczne, lecz powinno narastać:",
        answers: ["Gwałtownie.", "Pulsacyjnie.", "Stopniowo.", "Zawsze z pełną siłą."],
        correctAnswer: "Stopniowo."
    },
    {
        question: "Wibracja jest stosowana w przypadku:",
        answers: ["Ostrego stanu zapalnego.", "Wzmożonego napięcia mięśni.", "Krwiaków.", "Bliznowców."],
        correctAnswer: "Wzmożonego napięcia mięśni."
    },
];

let randomizedQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
let startTime;
let gameStarted = false;
const NUM_QUESTIONS = 100; // Ustawienie na 100 pytań

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const endQuizBtn = document.getElementById('end-quiz-btn'); // NOWY PRZYCISK
const quizArea = document.getElementById('quiz-area');
const resultsDiv = document.getElementById('results');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const feedbackDiv = document.getElementById('feedback');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const currentQuestionNumber = document.getElementById('currentQuestionNumber');
const totalQuestionsCount = document.getElementById('totalQuestionsCount');

// Funkcja do losowania pytań (Shuffle)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Funkcja do rozpoczęcia quizu
function startQuiz() {
    // Sprawdzenie czy mamy wystarczającą ilość pytań
    if (quizQuestions.length < NUM_QUESTIONS) {
        alert(`Błąd: W bazie danych jest tylko ${quizQuestions.length} pytań. Quiz wymaga ${NUM_QUESTIONS} pytań.`);
        return;
    }
    
    // 1. Losowanie całej puli pytań
    shuffleArray(quizQuestions);
    // 2. Wybieranie tylko pierwszych NUM_QUESTIONS (100)
    randomizedQuestions = quizQuestions.slice(0, NUM_QUESTIONS);
    
    currentQuestionIndex = 0;
    score = 0;
    gameStarted = true;
    
    startBtn.style.display = 'none';
    quizArea.style.display = 'block';
    resultsDiv.style.display = 'none';
    nextBtn.style.display = 'none';
    feedbackDiv.style.display = 'none';
    endQuizBtn.style.display = 'block'; // Pokaż przycisk "Zakończ Quiz"
    
    // Zaktualizowanie licznika pytań
    totalQuestionsCount.textContent = randomizedQuestions.length;
    currentQuestionNumber.textContent = 0;
    scoreDisplay.textContent = score;

    // Uruchomienie Timera
    startTime = Date.now();
    timerInterval = setInterval(updateTimer, 1000);

    showQuestion();
}

// Funkcja aktualizująca czas
function updateTimer() {
    const elapsed = Date.now() - startTime;
    const totalSeconds = Math.floor(elapsed / 1000);
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    timeDisplay.textContent = `${minutes}:${seconds}`;
}

// Funkcja wyświetlająca pytanie
function showQuestion() {
    if (currentQuestionIndex >= randomizedQuestions.length) {
        endQuiz();
        return;
    }

    const questionData = randomizedQuestions[currentQuestionIndex];
    
    // Aktualizacja numeru pytania
    currentQuestionNumber.textContent = currentQuestionIndex + 1;

    questionText.textContent = questionData.question;
    answersContainer.innerHTML = '';
    feedbackDiv.style.display = 'none';
    nextBtn.style.display = 'none';

    // Losowanie kolejności odpowiedzi
    let answers = [...questionData.answers];
    shuffleArray(answers);

    answers.forEach(answer => {
        const button = document.createElement('button');
        button.textContent = answer;
        button.classList.add('answer-btn');
        button.onclick = () => checkAnswer(answer, questionData.correctAnswer, button);
        answersContainer.appendChild(button);
    });
}

// Funkcja sprawdzająca odpowiedź
function checkAnswer(selectedAnswer, correctAnswer, selectedButton) {
    // Wyłączenie wszystkich przycisków
    Array.from(answersContainer.children).forEach(btn => btn.disabled = true);

    const isCorrect = selectedAnswer === correctAnswer;
    
    // Podświetlenie wybranej odpowiedzi
    if (isCorrect) {
        selectedButton.classList.add('correct');
        score++;
        scoreDisplay.textContent = score;
        feedbackDiv.textContent = '✅ Poprawna odpowiedź!';
        feedbackDiv.classList.add('correct');
        feedbackDiv.classList.remove('incorrect');
    } else {
        selectedButton.classList.add('incorrect');
        feedbackDiv.textContent = `❌ Zła odpowiedź. Prawidłowa to: ${correctAnswer}`;
        feedbackDiv.classList.add('incorrect');
        feedbackDiv.classList.remove('correct');
        
        // Podświetlenie prawidłowej odpowiedzi
        Array.from(answersContainer.children).forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add('correct-answer-highlight');
            }
        });
    }

    feedbackDiv.style.display = 'block';
    nextBtn.style.display = 'block';
}

// Funkcja do przejścia do następnego pytania
function nextQuestion() {
    currentQuestionIndex++;
    showQuestion();
}

// Funkcja kończąca quiz
function endQuiz() {
    clearInterval(timerInterval);
    gameStarted = false;

    quizArea.style.display = 'none';
    nextBtn.style.display = 'none';
    feedbackDiv.style.display = 'none';
    endQuizBtn.style.display = 'none'; // Ukryj przycisk "Zakończ Quiz"
    resultsDiv.style.display = 'block';

    // Wyświetlenie wyników
    document.getElementById('finalTime').textContent = timeDisplay.textContent;
    document.getElementById('finalScore').textContent = score;
    // Pytania, które faktycznie zostały zadane
    document.getElementById('finalTotal').textContent = currentQuestionIndex; 
}

// Podpięcie zdarzeń
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
endQuizBtn.addEventListener('click', endQuiz); // Podpięcie nowego przycisku

// Inicjalizacja wyświetlania całkowitej liczby pytań
totalQuestionsCount.textContent = NUM_QUESTIONS;