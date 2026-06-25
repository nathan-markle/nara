/* --- Internal Module Import --- */
mod objs;

/* --- Import Object Types --- */
use objs::{
    car::Car,
    driver::Driver,
    insurance::Insurance,
    service::Service,
};

/* --- Tests --- */
#[test]
fn create_driver() {
    let uuid: String = "4c817dcc-66a6-44fc-a3eb-b1c0ad4cfb1c".to_string();
    let f_name: String = "Nathan".to_string();
    let l_name: String = "Markle".to_string();
    let email: String = "nathan.markle21@gmail.com".to_string();
    
}