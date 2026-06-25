pub struct Insurance {
    start_date: String,
    end_date: String,
    provider: String,
    policy_number: String,
}

pub fn new(start_date: String, 
        end_date: String, 
        provider: String, 
        policy_number: String) -> Insurance {
    Insurance {
        start_date,
        end_date,
        provider,
        policy_number
    }
}