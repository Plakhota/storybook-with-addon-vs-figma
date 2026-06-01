/**
 * @type {import('@applitools/eyes-storybook').ApplitoolsConfig}
 **/

// const { spawn } = require('child_process');

// import { spawn } from 'child_process';
// const ls = spawn('ls', ['-lh', '/usr']);



module.exports = {

  
  appName: "YourApp626",
  batchName: 'My Storybook',
  accessibilityValidation: { level: 'AA', guidelinesVersion: 'WCAG_2_1' },
  jsonFilePath: 'artifacts/',
  saveNewTests: true,
  // saveDiffs: true,
  showLogs: true,
  // include: `/Button/`,
  // baselineEnvName: "outsideEnvName",
  // branchName: "andrei/storybook/myBranch",
  // parentBranchName: "andrei/storybook/main",
  // branchName: ls.stdout.toString().trim(),

  // properties: [[{name: 'My prop', value:'My value'}]],
  // batch.properties: [{name: 'Batch prop', value:'Batch value'}],  

  //properties: Array<{name,value}>
  // properties: [
  //   {name: 'My prop', value:'My value'},
  //   {name: 'My prop2', value:'My value2'},
  // ],


  browsersInfo: [
    //  {width: 1024, height: 768, name: 'firefox'},
     {width: 375, height: 768, name: 'chrome'},
    //  {iosDeviceInfo: {deviceName: 'iPhone 16'}},
    //  {chromeEmulationInfo: {deviceName: 'Galaxy S20'}},
  ]
};
