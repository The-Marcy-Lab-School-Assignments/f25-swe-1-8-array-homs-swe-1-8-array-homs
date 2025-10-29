const filterVipUsers = (users, vipUserIdsSet) => {
  return users.filter(user => vipUserIdsSet.has(user.id));
};


const multiplicativeAverage = (nums) => {
  const sum = nums.reduce((acc, curr) => acc * curr,)
  return sum / nums.length;
};

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
