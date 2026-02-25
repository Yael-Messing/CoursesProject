import React from 'react';
import { Link } from 'react-router-dom';

const NavBar = () => {
    return (
        <nav style={{
            backgroundColor: "rgba(255, 255, 255, 0.1)", /* צבע לבן עם שקיפות של 50% */
            width: '100%', /* רוחב מלא */
            padding: '10px 20px', /* ריפוד */
            boxSizing: 'border-box', /* מחשב את הרוחב הכולל */
            position: 'fixed', /* מוודא שה-NavBar יישאר במקום */
            top: 0, /* מיקום עליון */
            left: 0, /* מיקום שמאלי */
            zIndex: 1000, /* מעל רכיבים אחרים */
            display: 'flex',
            justifyContent: 'center', /* ממרכז את התוכן */
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'center', /* ממרכז את התוכן בתוך ה-div */
                alignItems: 'center',
                maxWidth: '1200px', /* רוחב מקסימלי */
                width: '100%', /* רוחב מלא */
            }}>
                <Link to="/" style={{
                    color: '#00BFFF', /* צבע תכלת חזק */
                    textDecoration: 'none', /* מסיר קווים תחתונים */
                    fontSize: '24px', /* גודל טקסט */
                    fontWeight: 'bold', /* עיבוי טקסט */
                    marginRight: '20px', /* רווח בין הלינקים */
                }}>
                    Home Page
                </Link>
                <div style={{
                    display: 'flex',
                    gap: '20px', /* רווח בין הפריטים */
                    alignItems: 'center', /* ממרכז את פריטי התפריט אנכית */
                }}>
                    
                    <Link to="/category" style={{
                        color: '#00BFFF', /* צבע תכלת חזק */
                        textDecoration: 'none', /* מסיר קווים תחתונים */
                        fontSize: '18px', /* גודל טקסט */
                    }}>
                        Categories
                    </Link>
                    <Link to="/lectures" style={{
                        color: '#00BFFF', /* צבע תכלת חזק */
                        textDecoration: 'none', /* מסיר קווים תחתונים */
                        fontSize: '18px', /* גודל טקסט */
                    }}>
                       Our Lecturers
                    </Link>
                    <Link to="/course" style={{
                        color: '#00BFFF', /* צבע תכלת חזק */
                        textDecoration: 'none', /* מסיר קווים תחתונים */
                        fontSize: '18px', /* גודל טקסט */
                    }}>
                        All Courses
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;
