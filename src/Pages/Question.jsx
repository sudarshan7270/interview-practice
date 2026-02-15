import { Fragment, useContext, useEffect, useState } from "react";
import AppContext, { Context } from "../AppContext";
import PaginatedComponent from "../Component/PaginatedComponent";

function Question() {
    const [selectedCountry, setSelectedCountry] = useState("")
    const [selectedCity, setSelectedCity] = useState("")
    // const status="Complete"
    const [status, setstatus] = useState("")
    const [isChecked, setIsChecked] = useState(false)
    const [error, setError] = useState(null)
    const { theme, setTheme } = useContext(Context)








    const countries = {
        India: ["Delhi", "Mumbai"],
        USA: ["New York", "Texas"],
        UK: ["London", "Manchester"]
    };
    useEffect(() => {
        setError("")
        if (selectedCity && selectedCountry && status && isChecked) {
            console.log("Country", selectedCountry)
            console.log("city", selectedCity)
            console.log("status", status)
            console.log("checked", isChecked)

        }

    }, [selectedCountry, selectedCity, status, isChecked])
    useEffect(() => {
        setSelectedCity("")
    }, [selectedCountry])

    const handleFormSubmit = () => {
        if (!selectedCountry || !selectedCity) {
            setError("location")
            return
        }
        if (!status) {
            setError("status")
            return
        }
        if (!isChecked) {
            setError("agree")
            return
        }
        console.log(selectedCountry, selectedCity)
        console.log(status)
        console.log(isChecked)

    }


    return (
        <Fragment>
            <div>Question</div>
            <select onChange={(e) => setSelectedCountry(e.target.value)} value={selectedCountry || "Selected Country"}>
                <option value={""}>Select Country</option>
                {Object.keys(countries).map((cou) => (
                    <option key={cou} value={cou} >{cou}</option>
                ))}
            </select>
            <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                <option value={""}>select city</option>
                {countries[selectedCountry] && countries[selectedCountry].map((city) => (
                    <option key={city} value={city}>{city}</option>
                ))}
            </select>
            {error === "location" && <p style={{ color: "red" }}>Select both location correctly</p>}


            <p>Radio Button</p>

            <div>
                <input onChange={(e) => setstatus(e.target.value)} checked={status === "Active"} value={"Active"} name="status" type="radio" />
                <span>Active</span>
            </div>
            <div>
                <input value={"Complete"} onChange={(e) => setstatus(e.target.value)} checked={status === "Complete"} name="status" type="radio" />
                <span>Complete</span>
            </div>
            {error === "status" && <p style={{ color: "red" }}>Please Select Status</p>}

            <div>
                <input checked={isChecked} onChange={(e) => setIsChecked(prev => !prev)} type="checkbox" />
                <span>I agree</span>
            </div>
            {error === "agree" && <p style={{ color: "red" }}>please agree permisson</p>}

            <button disabled={!selectedCity || !selectedCountry || !status || !isChecked} onClick={() => handleFormSubmit()}>Submit</button>

        </Fragment>
    );
}
export default Question
