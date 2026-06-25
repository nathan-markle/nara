/* --- Import standard library functions --- */
use std::fmt;

/* --- Import internal objects --- */
use crate::objs::{
    car,
    insurance
};

pub struct Driver {
    user_uuid: String,
    f_name: String,
    l_name: String,
    email: String,
    ac_list: Vec<car::Car>,
    license_list: Vec<License>,
    insurance_number: Option<String>,
    check_in_date: Option<String>,
}

impl fmt::Display for Driver {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        let ac_list_len = self.ac_list.len();
        let license_list_len = self.license_list.len();
        let i_num: String;
        let c_in: String;
        match &self.insurance_number {
            Some(num) => i_num = num.clone(),
            None => i_num = "<None>".to_string(),
        }
        match &self.check_in_date {
            Some(check_in) => c_in = check_in.clone(),
            None => c_in = "<None>".to_string(),
        }
        write!(f, "User: {} {}\n\tEmail: {}\n\tNumber of Cars: {}\n\t
                Number of Licenses: {}\n\tInsurance Number: {}\n\t
                Check In Date: {}\n",
                self.f_name,
                self.l_name,
                self.email,
                ac_list_len,
                license_list_len,
                i_num,
                c_in,
            )
    }
}

impl Driver {
    pub fn new(user_uuid: String,
        f_name: String,
        l_name: String,
        email: String,
        ac_list: Vec<car::Car>,
        license_list: Vec<License>,
        insurance_number: Option<String>,
        check_in_date: Option<String>,)
}

struct License {
    license_number: String,
    name: String,
    street_address: String,
    town: String,
    zip_code: String,
    state: String,
    class: char,
    issued_date: String,
    expiration_date: String,
}
