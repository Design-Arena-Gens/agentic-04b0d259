"use client";

import { useState } from "react";
import { useCRMStore } from "@/lib/stores/crm-store";
import { motion } from "framer-motion";
import { ShieldCheck, Wrench, Warehouse, UsersRound } from "lucide-react";

type OrderStatus = "ожидает" | "в работе" | "готово" | "выдано";

const statusColors: Record<OrderStatus, string> = {
  ожидает: "bg-[#fff3d6] text-[#9f6b00]",
  "в работе": "bg-[#dce9ff] text-[#3757d0]",
  готово: "bg-[#dcfce7] text-[#026f3d]",
  выдано: "bg-[#f1f5f9] text-[#1e293b]",
};

const statusOptions: OrderStatus[] = [
  "ожидает",
  "в работе",
  "готово",
  "выдано",
];

export function AdminDashboard() {
  const { inventory, orders, employees, addInventory, addOrder, addEmployee } =
    useCRMStore();

  const [inventoryForm, setInventoryForm] = useState({
    name: "",
    category: "",
    stock: 0,
    reserved: 0,
    cost: 0,
    supplier: "",
    etaDays: 1,
  });

  const [orderForm, setOrderForm] = useState({
    client: "",
    vehicle: "",
    service: "",
    status: "ожидает" as OrderStatus,
    parts: "",
    expectedAt: "",
  });

  const [employeeForm, setEmployeeForm] = useState({
    name: "",
    role: "",
    rate: 0,
    hours: 160,
    bonus: 0,
  });

  const payrollTotal = employees.reduce(
    (total, employee) => total + employee.rate * employee.hours + employee.bonus,
    0,
  );

  const stockValue = inventory.reduce(
    (total, item) => total + item.stock * item.cost,
    0,
  );

  const reservedValue = inventory.reduce(
    (total, item) => total + item.reserved * item.cost,
    0,
  );

  const completionRatio =
    orders.length === 0
      ? 0
      : Math.round(
          (orders.filter((order) => order.status === "готово").length /
            orders.length) *
            100,
        );

  return (
    <section className="container-soft py-16 sm:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <span className="text-xs uppercase tracking-[0.4em] text-slate-400">
          Админ-панель
        </span>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
          CRM Aurora Flow: учёт запчастей, зарплат и заказов
        </h1>
        <p className="mt-4 text-base text-slate-600">
          Управляйте заказами, запчастями и командой в одном окне. Данные
          синхронизируются с сервисом в реальном времени и доступны владельцу
          бизнеса 24/7.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Стоимость склада"
          value={`${stockValue.toLocaleString("ru-RU")} ₽`}
          icon={<Warehouse className="h-10 w-10 text-[#5c7cfb]" />}
        />
        <KpiCard
          title="Резерв под ремонт"
          value={`${reservedValue.toLocaleString("ru-RU")} ₽`}
          icon={<ShieldCheck className="h-10 w-10 text-[#34c9ad]" />}
        />
        <KpiCard
          title="Зарплатный фонд"
          value={`${payrollTotal.toLocaleString("ru-RU")} ₽`}
          icon={<UsersRound className="h-10 w-10 text-[#fb926b]" />}
        />
        <KpiCard
          title="Заказы «Готово»"
          value={`${completionRatio}%`}
          icon={<Wrench className="h-10 w-10 text-[#936bfb]" />}
        />
      </div>

      <div className="mt-12 grid gap-10 xl:grid-cols-[1.3fr,1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="glass-panel rounded-3xl border border-white/60 p-8 shadow-xl shadow-[#a4b9ff]/15"
        >
          <SectionTitle
            title="Склад и поставки"
            description="Запчасти под заказ, остатки на складе, резервирование и ожидаемые поставки."
          />
          <div className="overflow-x-auto">
            <table className="mt-6 w-full table-auto border-separate border-spacing-y-2 text-sm text-slate-600">
              <thead>
                <tr className="text-left text-xs uppercase tracking-[0.3em] text-slate-400">
                  <th className="px-4 py-2">Запчасть</th>
                  <th className="px-4 py-2">Категория</th>
                  <th className="px-4 py-2">Остаток</th>
                  <th className="px-4 py-2">Резерв</th>
                  <th className="px-4 py-2">Стоимость</th>
                  <th className="px-4 py-2">Поставщик</th>
                  <th className="px-4 py-2">ETA</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((item) => (
                  <tr
                    key={item.id}
                    className="rounded-2xl border border-white/60 bg-white/70 text-sm text-slate-600 shadow-sm shadow-[#a4b9ff]/10"
                  >
                    <td className="rounded-l-2xl px-4 py-3 font-semibold text-slate-900">
                      {item.name}
                    </td>
                    <td className="px-4 py-3">{item.category}</td>
                    <td className="px-4 py-3">{item.stock}</td>
                    <td className="px-4 py-3">{item.reserved}</td>
                    <td className="px-4 py-3">
                      {item.cost.toLocaleString("ru-RU")} ₽
                    </td>
                    <td className="px-4 py-3">{item.supplier}</td>
                    <td className="rounded-r-2xl px-4 py-3">
                      {item.etaDays} дн.
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form
            className="mt-8 grid gap-4 md:grid-cols-2"
            onSubmit={(event) => {
              event.preventDefault();
              addInventory({
                name: inventoryForm.name,
                category: inventoryForm.category,
                stock: inventoryForm.stock,
                reserved: inventoryForm.reserved,
                cost: inventoryForm.cost,
                supplier: inventoryForm.supplier,
                etaDays: inventoryForm.etaDays,
              });
              setInventoryForm({
                name: "",
                category: "",
                stock: 0,
                reserved: 0,
                cost: 0,
                supplier: "",
                etaDays: 1,
              });
            }}
          >
            <FormField
              label="Название"
              value={inventoryForm.name}
              onChange={(value) =>
                setInventoryForm((prev) => ({ ...prev, name: value }))
              }
            />
            <FormField
              label="Категория"
              value={inventoryForm.category}
              onChange={(value) =>
                setInventoryForm((prev) => ({ ...prev, category: value }))
              }
            />
            <FormField
              label="Остаток"
              type="number"
              value={inventoryForm.stock.toString()}
              onChange={(value) =>
                setInventoryForm((prev) => ({ ...prev, stock: Number(value) }))
              }
            />
            <FormField
              label="Резерв"
              type="number"
              value={inventoryForm.reserved.toString()}
              onChange={(value) =>
                setInventoryForm((prev) => ({
                  ...prev,
                  reserved: Number(value),
                }))
              }
            />
            <FormField
              label="Стоимость"
              type="number"
              value={inventoryForm.cost.toString()}
              onChange={(value) =>
                setInventoryForm((prev) => ({ ...prev, cost: Number(value) }))
              }
            />
            <FormField
              label="Поставщик"
              value={inventoryForm.supplier}
              onChange={(value) =>
                setInventoryForm((prev) => ({ ...prev, supplier: value }))
              }
            />
            <FormField
              label="ETA (дней)"
              type="number"
              value={inventoryForm.etaDays.toString()}
              onChange={(value) =>
                setInventoryForm((prev) => ({
                  ...prev,
                  etaDays: Number(value),
                }))
              }
            />
            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#7b9cff] to-[#6ae3d3] px-6 py-3 text-sm font-semibold text-white shadow transition hover:-translate-y-0.5 md:col-span-2"
            >
              Добавить запчасть
            </button>
          </form>
        </motion.div>

        <div className="space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            viewport={{ once: true }}
            className="glass-panel rounded-3xl border border-white/60 p-8 shadow-xl shadow-[#a4b9ff]/15"
          >
            <SectionTitle
              title="Расчёт зарплаты"
              description="Ставка, часы и бонусы по каждому сотруднику. Формула: ставка × часы + бонус."
            />
            <ul className="mt-6 space-y-4">
              {employees.map((employee) => {
                const total =
                  employee.rate * employee.hours + employee.bonus;
                return (
                  <li
                    key={employee.id}
                    className="rounded-2xl border border-white/60 bg-white/70 p-4 text-sm text-slate-600"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-base font-semibold text-slate-900">
                          {employee.name}
                        </p>
                        <p>{employee.role}</p>
                      </div>
                      <div className="text-right text-sm">
                        <p>Ставка: {employee.rate} ₽/ч</p>
                        <p>Часы: {employee.hours}</p>
                        <p>Бонус: {employee.bonus.toLocaleString("ru-RU")} ₽</p>
                        <p className="font-semibold text-slate-900">
                          Итого: {total.toLocaleString("ru-RU")} ₽
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <form
              className="mt-6 grid gap-3"
              onSubmit={(event) => {
                event.preventDefault();
                addEmployee({
                  name: employeeForm.name,
                  role: employeeForm.role,
                  rate: employeeForm.rate,
                  hours: employeeForm.hours,
                  bonus: employeeForm.bonus,
                });
                setEmployeeForm({
                  name: "",
                  role: "",
                  rate: 0,
                  hours: 160,
                  bonus: 0,
                });
              }}
            >
              <FormField
                label="Сотрудник"
                value={employeeForm.name}
                onChange={(value) =>
                  setEmployeeForm((prev) => ({ ...prev, name: value }))
                }
              />
              <FormField
                label="Роль"
                value={employeeForm.role}
                onChange={(value) =>
                  setEmployeeForm((prev) => ({ ...prev, role: value }))
                }
              />
              <div className="grid grid-cols-3 gap-3">
                <FormField
                  label="Ставка"
                  type="number"
                  value={employeeForm.rate.toString()}
                  onChange={(value) =>
                    setEmployeeForm((prev) => ({
                      ...prev,
                      rate: Number(value),
                    }))
                  }
                />
                <FormField
                  label="Часы"
                  type="number"
                  value={employeeForm.hours.toString()}
                  onChange={(value) =>
                    setEmployeeForm((prev) => ({
                      ...prev,
                      hours: Number(value),
                    }))
                  }
                />
                <FormField
                  label="Бонус"
                  type="number"
                  value={employeeForm.bonus.toString()}
                  onChange={(value) =>
                    setEmployeeForm((prev) => ({
                      ...prev,
                      bonus: Number(value),
                    }))
                  }
                />
              </div>
              <button
                type="submit"
                className="mt-1 inline-flex items-center justify-center rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-[#4f63f7] shadow transition hover:bg-white"
              >
                Добавить сотрудника
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass-panel rounded-3xl border border-white/60 p-8 shadow-xl shadow-[#a4b9ff]/15"
          >
            <SectionTitle
              title="Заказы на ремонт"
              description="Статусы, автомобили, клиенты и список запчастей по каждому заказу."
            />
            <ul className="mt-6 space-y-4">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="rounded-2xl border border-white/60 bg-white/70 p-4 text-sm text-slate-600"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-base font-semibold text-slate-900">
                        {order.service}
                      </p>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p>
                      Клиент: <strong>{order.client}</strong>
                    </p>
                    <p>
                      Автомобиль: <strong>{order.vehicle}</strong>
                    </p>
                    <p>
                      Запчасти: <strong>{order.parts.join(", ")}</strong>
                    </p>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                      Готовность: {order.expectedAt}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <form
              className="mt-6 grid gap-3"
              onSubmit={(event) => {
                event.preventDefault();
                addOrder({
                  client: orderForm.client,
                  vehicle: orderForm.vehicle,
                  service: orderForm.service,
                  status: orderForm.status,
                  parts: orderForm.parts
                    .split(",")
                    .map((value) => value.trim())
                    .filter(Boolean),
                  expectedAt: orderForm.expectedAt || "Согласовать",
                });
                setOrderForm({
                  client: "",
                  vehicle: "",
                  service: "",
                  status: "ожидает",
                  parts: "",
                  expectedAt: "",
                });
              }}
            >
              <FormField
                label="Клиент"
                value={orderForm.client}
                onChange={(value) =>
                  setOrderForm((prev) => ({ ...prev, client: value }))
                }
              />
              <FormField
                label="Автомобиль"
                value={orderForm.vehicle}
                onChange={(value) =>
                  setOrderForm((prev) => ({ ...prev, vehicle: value }))
                }
              />
              <FormField
                label="Услуга"
                value={orderForm.service}
                onChange={(value) =>
                  setOrderForm((prev) => ({ ...prev, service: value }))
                }
              />
              <FormField
                label="Статус"
                value={orderForm.status}
                onChange={(value) =>
                  setOrderForm((prev) => ({
                    ...prev,
                    status: value as OrderStatus,
                  }))
                }
                options={statusOptions}
              />
              <FormField
                label="Запчасти (через запятую)"
                value={orderForm.parts}
                onChange={(value) =>
                  setOrderForm((prev) => ({ ...prev, parts: value }))
                }
              />
              <FormField
                label="Готовность"
                value={orderForm.expectedAt}
                onChange={(value) =>
                  setOrderForm((prev) => ({ ...prev, expectedAt: value }))
                }
              />
              <button
                type="submit"
                className="mt-1 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#7b9cff] to-[#6ae3d3] px-6 py-3 text-sm font-semibold text-white shadow transition hover:-translate-y-0.5"
              >
                Добавить заказ
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

type KpiCardProps = {
  title: string;
  value: string;
  icon: React.ReactNode;
};

function KpiCard({ title, value, icon }: KpiCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      viewport={{ once: true }}
      className="glass-panel flex flex-col gap-4 rounded-3xl border border-white/60 p-6 shadow-lg shadow-[#a4b9ff]/15"
    >
      {icon}
      <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
        {title}
      </span>
      <span className="text-2xl font-semibold text-slate-900">{value}</span>
    </motion.div>
  );
}

type SectionTitleProps = {
  title: string;
  description: string;
};

function SectionTitle({ title, description }: SectionTitleProps) {
  return (
    <div className="flex flex-col gap-1">
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  );
}

type FormFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "number";
  options?: readonly string[];
};

function FormField({
  label,
  value,
  onChange,
  type = "text",
  options,
}: FormFieldProps) {
  return (
    <label className="flex flex-col gap-2 text-sm text-slate-600">
      <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
        {label}
      </span>
      {options && options.length ? (
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm text-slate-700 shadow-inner shadow-white/60 focus:border-[#7b9cff]/40 focus:outline-none focus:ring-2 focus:ring-[#7b9cff]/20"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm text-slate-700 shadow-inner shadow-white/60 focus:border-[#7b9cff]/40 focus:outline-none focus:ring-2 focus:ring-[#7b9cff]/20"
        />
      )}
    </label>
  );
}
