
import {
    Package,
    CheckCircle,
    Activity,
    Wrench
} from "lucide-react";

function StatsCards({ equipment }) {
    const total = equipment.length;

    const available = equipment.filter(
        (item) => item.status === "Available"
    ).length;

    const inUse = equipment.filter(
        (item) => item.status === "In Use"
    ).length;

    const maintenance = equipment.filter(
        (item) => item.status === "Maintenance"
    ).length;

    const cards = [
        {
            title: "Total Equipment",
            value: total,
            icon: Package,
            color: "blue"
        },
        {
            title: "Available",
            value: available,
            icon: CheckCircle,
            color: "green"
        },
        {
            title: "In Use",
            value: inUse,
            icon: Activity,
            color: "orange"
        },
        {
            title: "Maintenance",
            value: maintenance,
            icon: Wrench,
            color: "red"
        }
    ];

    return (
        <section className="stats-grid">
            {cards.map((card) => {
                const Icon = card.icon;

                return (
                    <article className="stat-card" key={card.title}>
                        <div className={`stat-icon ${card.color}`}>
                            <Icon size={22} />
                        </div>

                        <div>
                            <p>{card.title}</p>
                            <h2>{card.value}</h2>
                        </div>
                    </article>
                );
            })}
        </section>
    );
}

export default StatsCards;
