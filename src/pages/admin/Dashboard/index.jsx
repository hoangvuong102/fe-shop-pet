import React from 'react';
import styles from './Dashboard.module.scss';

const Dashboard = () => {
    const cards = [
        { title: 'Total Earning', value: '$500.00', color: '#6c5ce7', icon: 'fa-solid fa-wallet' },
        { title: 'Total Order', value: '$108', color: '#0984e3', icon: 'fa-solid fa-cart-shopping' },
        { title: 'Total Income', value: '$203k', color: '#00b894', icon: 'fa-solid fa-sack-dollar' },
    ];

    const stocks = [
        { name: 'Bajaj Finery', profit: '+10%', value: '$1839.00', color: 'green' },
        { name: 'TTML', profit: '-10%', value: '$6.368', color: 'red' },
        { name: 'Reliance', profit: '+10%', value: '$458.63', color: 'green' },
        { name: 'TTML', profit: '-10%', value: '$5.631', color: 'red' },
    ];

    return (
        <div className={styles['dashboard']}>
            <div className={styles['card-grid']}>
                {cards.map((item, index) => (
                    <div key={index} className={styles['card']} style={{ backgroundColor: item.color }}>
                        <div className={styles['card-icon']}>
                            <i className={item.icon}></i>
                        </div>
                        <div>
                            <h2>{item.value}</h2>
                            <p>{item.title}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className={styles['content-row']}>
                <div className={styles['chart-box']}>
                    <h3>Total Growth</h3>
                    <img src="https://cdn-icons-png.flaticon.com/512/2200/2200573.png" alt="chart" />
                </div>

                <div className={styles['stocks-box']}>
                    <h3>Popular Stocks</h3>
                    <ul>
                        {stocks.map((s, i) => (
                            <li key={i}>
                                <span>{s.name}</span>
                                <span style={{ color: s.color }}>{s.profit}</span>
                                <strong>{s.value}</strong>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
