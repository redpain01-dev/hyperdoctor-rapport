// 브라우저 SpeechRecognition API는 표준 TypeScript DOM lib에 아직 포함되지 않아
// 이 앱에서 필요한 최소 타입만 직접 선언한다.
interface SpeechRecognitionResultLike {
  transcript: string;
}

interface SpeechRecognitionResultListLike {
  [index: number]: SpeechRecognitionResultLike[];
}

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultListLike;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface SpeechRecognition extends EventTarget {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
}
