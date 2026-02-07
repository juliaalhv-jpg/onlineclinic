import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  ChevronLeft, 
  Send, 
  CheckCircle2, 
  FileText, 
  AlertCircle 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { QUESTIONNAIRE_STRUCTURE, Question } from "@/lib/mockQuestionnaire";

export default function QuestionnairePage() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const activeSection = QUESTIONNAIRE_STRUCTURE[activeSectionIndex];
  const progress = ((activeSectionIndex) / QUESTIONNAIRE_STRUCTURE.length) * 100;

  const handleAnswer = (questionId: string, value: any) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleNext = () => {
    if (activeSectionIndex < QUESTIONNAIRE_STRUCTURE.length - 1) {
      setActiveSectionIndex(prev => prev + 1);
      window.scrollTo(0, 0);
    } else {
      setIsSubmitted(true);
      toast({
        title: "Анкета отправлена",
        description: "Ваши ответы сохранены и отправлены специалисту.",
      });
      // In a real app, this would send data to backend
    }
  };

  const handlePrev = () => {
    if (activeSectionIndex > 0) {
      setActiveSectionIndex(prev => prev - 1);
      window.scrollTo(0, 0);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center space-y-6">
          <div className="h-20 w-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Анкета отправлена!</h2>
            <p className="text-slate-500 mt-2">Спасибо за заполнение. Ваш специалист изучит ответы и подготовит рекомендации.</p>
          </div>
          <Button className="w-full bg-[#0E8C8C] hover:bg-[#0C7A7A]" onClick={() => setLocation("/dashboard/client")}>
            Вернуться в кабинет
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b px-4 h-16 flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={() => setLocation("/dashboard/client")}>
          <ChevronLeft className="mr-1 h-5 w-5" />
          Назад
        </Button>
        <span className="font-semibold text-slate-900">Анкета здоровья</span>
        <div className="w-20 text-right text-xs text-muted-foreground">
          {Math.round(((activeSectionIndex + 1) / QUESTIONNAIRE_STRUCTURE.length) * 100)}%
        </div>
      </div>
      <Progress value={progress} className="h-1 rounded-none bg-slate-100" />

      {/* Content */}
      <div className="flex-1 max-w-3xl w-full mx-auto p-4 md:p-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">{activeSection.title}</h1>
          <p className="text-slate-500">Пожалуйста, ответьте на вопросы максимально честно.</p>
        </div>

        <div className="space-y-8">
          {activeSection.questions.map((q) => (
            <div key={q.id} className="space-y-3 bg-white p-6 rounded-xl border shadow-sm">
              {q.type === 'header' && (
                <div className="pt-4 pb-2 border-b">
                  <h3 className="font-medium text-slate-900">{q.text}</h3>
                </div>
              )}

              {q.type !== 'header' && (
                <Label className="text-base font-semibold text-slate-800">
                  {q.text}
                </Label>
              )}
              
              {q.type === 'text' && (
                <Textarea 
                  placeholder={q.placeholder || "Ваш ответ..."}
                  className="min-h-[100px] resize-none bg-slate-50"
                  value={answers[q.id] || ""}
                  onChange={(e) => handleAnswer(q.id, e.target.value)}
                />
              )}

              {q.type === 'number' && (
                <Input 
                  type="number"
                  placeholder="0" 
                  className="bg-slate-50"
                  value={answers[q.id] || ""}
                  onChange={(e) => handleAnswer(q.id, e.target.value)}
                />
              )}

              {q.type === 'date' && (
                <Input 
                  type="date"
                  className="bg-slate-50"
                  value={answers[q.id] || ""}
                  onChange={(e) => handleAnswer(q.id, e.target.value)}
                />
              )}

              {q.type === 'radio' && q.options && (
                <RadioGroup 
                  value={answers[q.id] || ""} 
                  onValueChange={(val) => handleAnswer(q.id, val)}
                  className="space-y-2"
                >
                  {q.options.map((opt) => (
                    <div key={opt} className="flex items-center space-x-2">
                      <RadioGroupItem value={opt} id={`${q.id}-${opt}`} />
                      <Label htmlFor={`${q.id}-${opt}`} className="font-normal cursor-pointer">{opt}</Label>
                    </div>
                  ))}
                </RadioGroup>
              )}

              {q.type === 'checkbox' && q.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options.map((opt) => {
                    const currentValues = answers[q.id] || [];
                    const isChecked = currentValues.includes(opt);
                    return (
                      <div key={opt} className="flex items-center space-x-2">
                        <Checkbox 
                          id={`${q.id}-${opt}`} 
                          checked={isChecked}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              handleAnswer(q.id, [...currentValues, opt]);
                            } else {
                              handleAnswer(q.id, currentValues.filter((v: string) => v !== opt));
                            }
                          }}
                        />
                        <Label htmlFor={`${q.id}-${opt}`} className="font-normal cursor-pointer">{opt}</Label>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-8 pb-20">
          <Button 
            variant="outline" 
            onClick={handlePrev} 
            disabled={activeSectionIndex === 0}
            className="w-32"
          >
            Назад
          </Button>
          
          <Button 
            onClick={handleNext}
            className="w-32 bg-[#0E8C8C] hover:bg-[#0C7A7A]"
          >
            {activeSectionIndex === QUESTIONNAIRE_STRUCTURE.length - 1 ? (
              <>
                Отправить <Send className="ml-2 h-4 w-4" />
              </>
            ) : (
              "Далее"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
