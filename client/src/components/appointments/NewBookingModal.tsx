import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar as CalendarIcon, Clock, CreditCard, ChevronDown, User, Plus, X, Loader2 } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import type { Client } from "@shared/schema";

type AppointmentType = "initial" | "consultation" | "followup";

interface NewBookingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function NewBookingModal({ open, onOpenChange }: NewBookingModalProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedClient, setSelectedClient] = useState<string>("");
  const [appointmentType, setAppointmentType] = useState<AppointmentType>("initial");
  const [services, setServices] = useState<string[]>([]);

  const { data: clients = [], isLoading } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });
  
  const handleAddService = () => {
    const serviceName = appointmentType === 'initial' ? 'Первичная консультация' : 
                        appointmentType === 'followup' ? 'Повторная консультация' : 'Консультация';
    if (!services.includes(serviceName)) {
        setServices([...services, serviceName]);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl p-0 overflow-hidden h-[90vh] flex flex-col sm:flex-row gap-0">
        
        <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-slate-50/50">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-bold">Новое бронирование</DialogTitle>
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              <span className="mr-2">↻</span> Повторять
            </Button>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl border shadow-sm">
               <Label className="text-base font-semibold mb-3 block">Услуги</Label>
               {services.length > 0 ? (
                 <div className="space-y-2 mb-3">
                   {services.map((service, idx) => (
                     <div key={idx} className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border">
                       <span>{service}</span>
                       <Button variant="ghost" size="sm" onClick={() => setServices(services.filter(s => s !== service))}>
                         <X className="h-4 w-4" />
                       </Button>
                     </div>
                   ))}
                 </div>
               ) : null}
               <Button 
                variant="outline" 
                className="w-full border-dashed border-2 py-6 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5"
                onClick={handleAddService}
               >
                 <Plus className="mr-2 h-4 w-4" />
                 Добавить услугу
               </Button>
            </div>

            <div className="bg-white p-4 rounded-xl border shadow-sm space-y-4">
               <div className="flex justify-between items-center">
                 <Label className="text-base font-semibold">Клиент</Label>
                 <Button variant="link" className="text-[#0E8C8C] font-semibold h-auto p-0">СОЗДАТЬ НОВОГО</Button>
               </div>
               
               <Select value={selectedClient} onValueChange={setSelectedClient}>
                 <SelectTrigger className="h-12 bg-slate-50 border-0 ring-1 ring-slate-200 focus:ring-2 focus:ring-[#0E8C8C]">
                   <div className="flex items-center gap-2 text-muted-foreground">
                     <User className="h-4 w-4" />
                     <SelectValue placeholder="Не выбран (Анонимный)" />
                   </div>
                 </SelectTrigger>
                 <SelectContent>
                   {isLoading ? (
                     <div className="flex items-center justify-center p-2">
                       <Loader2 className="h-4 w-4 animate-spin" />
                     </div>
                   ) : (
                     clients.map(client => (
                       <SelectItem key={client.id} value={client.id}>{client.fullName}</SelectItem>
                     ))
                   )}
                 </SelectContent>
               </Select>
            </div>

            <div className="bg-white p-4 rounded-xl border shadow-sm">
               <Label className="text-base font-semibold mb-3 block text-muted-foreground font-normal">Примечание только для внутреннего использования</Label>
               <Textarea 
                placeholder="Напишите заметку..." 
                className="resize-none bg-slate-50 border-0 ring-1 ring-slate-200 focus:ring-2 focus:ring-[#0E8C8C] min-h-[100px]" 
               />
            </div>
          </div>
        </div>

        <div className="w-[350px] bg-white border-l p-6 flex flex-col justify-between shadow-xl z-10">
          <div className="space-y-6">
            <h3 className="font-bold text-lg">Итого</h3>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Промежуточный итог</span>
                <span>{appointmentType === 'initial' ? '7 000' : '5 000'} ₽</span>
              </div>
              <div className="flex justify-between font-medium text-slate-900 pt-2 border-t">
                <span>Итого за бронирование</span>
                <span>{appointmentType === 'initial' ? '7 000' : '5 000'} ₽</span>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border space-y-3">
              <div className="flex items-center justify-center mb-2">
                 <div className="h-10 w-10 bg-white rounded-full border flex items-center justify-center shadow-sm">
                   <Clock className="h-5 w-5 text-slate-700" />
                 </div>
              </div>
              
              <div className="text-center">
                 <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" className="font-semibold text-lg hover:bg-transparent p-0 h-auto">
                        {date ? format(date, "EEE, d MMM yyyy", { locale: ru }) : "Выберите дату"} 
                        <span className="mx-2">•</span> 
                        14:10
                        <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="center">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  
                  <div className="mt-3">
                    <Select value={appointmentType} onValueChange={(v) => setAppointmentType(v as AppointmentType)}>
                       <SelectTrigger className="w-full h-9 bg-blue-50 border-blue-100 text-blue-700 font-medium text-xs justify-center">
                         <SelectValue />
                       </SelectTrigger>
                       <SelectContent>
                         <SelectItem value="initial">Первичная консультация</SelectItem>
                         <SelectItem value="consultation">Консультация</SelectItem>
                         <SelectItem value="followup">Повторная консультация</SelectItem>
                       </SelectContent>
                    </Select>
                  </div>
              </div>
            </div>

            <div className="space-y-2">
               <Label>Комментарий</Label>
               <Input className="bg-white" />
            </div>
            
            <div className="space-y-2">
               <Label className="text-xs text-muted-foreground">Источник заказа</Label>
               <Select defaultValue="phone">
                 <SelectTrigger>
                   <SelectValue placeholder="Выберите источник" />
                 </SelectTrigger>
                 <SelectContent>
                   <SelectItem value="phone">По телефону</SelectItem>
                   <SelectItem value="site">С сайта</SelectItem>
                   <SelectItem value="recommendation">Рекомендация</SelectItem>
                 </SelectContent>
               </Select>
            </div>
            
            <div className="pt-4">
              <div className="text-xs text-muted-foreground mb-1">Создано</div>
              <div className="font-medium">Храмова-Воробьева Юлия</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-6">
            <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold">
              Сохранить
            </Button>
            <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold flex items-center justify-center gap-2">
              Оплата <span className="opacity-70">›</span>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
