import MemberStats from '../../components/MemberStats';
import CenteredContainer from '../../components/CenteredContainer';
import { profileStyles } from '../../constants/styles';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function Profile() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const loadUser = async () => {
            console.log("loading user")
            const userData = await AsyncStorage.getItem('user');
            setUser(JSON.parse(userData));
            console.log(JSON.parse(userData))
        };
        loadUser();
    }, []);
    return (
        <CenteredContainer>
            <MemberStats styles={profileStyles} user={user}/>
        </CenteredContainer>
    );
}