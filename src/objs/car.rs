/* --- Internal Objects --- */
use crate::objs::insurance;

pub struct Car {
    make: String,
    model: String,
    purchase_date: String,
    license_plate: String,
    vin: String,
    insurance: Option<Vec<insurance::Insurance>>,
    mileage: u64,
}

struct Registration {
    state: String,
    start_date: String,
    end_date: String,
}

impl Car {
    pub fn update_mileage(&mut self, new_mileage: u64) -> bool {
        if new_mileage > self.mileage {
            self.mileage = new_mileage;
            return true
        }
        false
    }
}

