<View style={styles.switchCircle}>
    <Switch
    trackColor={{false: colors.lightGray, true: colors.lightGray}}
    thumbColor={item.user_type === "admin" ? colors.primaryBlue : colors.black}
    ios_backgroundColor={colors.lightGray}
    onValueChange={() => toggleAdmin(item)}
    value={item.user_type === "admin"}
    />
</View>