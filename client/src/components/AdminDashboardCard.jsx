

const AdminDashboardCard = ({icon , title, value}) => {
    return (
        <div>
            <div className="flex items-center justify-content border-2 border-gray-500 p-4 rounded-xl">
                <div className="text-2xl">{icon}</div>
                <div className="ml-4">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="text-2xl font-bold">{value}</p>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboardCard;