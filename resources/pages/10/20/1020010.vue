<template>
  <v-container fluid class="px-0 pt-0">

    <v-row no-gutters>
      <v-col cols="12">
        <v-btn-toggle dense
                      mandatory
                      :color="currentTheme"
                      v-model="selectedTab">
          <v-btn value="tab1">{{ $t('process') }}</v-btn>
          <!--<v-btn value="tab2">{{ $t('import') }}</v-btn>-->
        </v-btn-toggle>
      </v-col>
    </v-row>

    <v-row no-gutters align="center" justify="center" class="pt-4 font-weight-bold">
      <v-col cols='12' align="center">
        <v-card outlined tile v-resize="onResize" v-show="selectedTab == undefined || selectedTab == 'tab1'" width="1000">
          <v-card width="1000">
            <v-card-title class="subtitle-1 primary-gradient white--text py-1">
              <v-spacer></v-spacer>
              <span>{{ $t('process data') }}</span>
              <v-spacer></v-spacer>
            </v-card-title>

            <v-row>

              <v-col cols="12" lg="12" align="left">

                <v-row no-gutters>
                  <v-col cols="12" lg="12">
                    <v-row no-gutters>
                      <v-col cols="12" lg="4" class='pl-2 pr-2'>
                        <v-select dense cache-items hide-details outlined
                                  item-value="PK"
                                  item-text="TEXT"
                                  :label="$t('company')"
                                  :items="companyList"
                                  :disabled="isInProcessing"
                                  v-model="selectedCompany"
                                  class="white">
                        </v-select>
                      </v-col>
                      <v-col cols="12" lg="4" class='pl-2 pr-2'>
                        <v-select dense cache-items hide-details outlined
                                  item-value="PK"
                                  item-text="TEXT"
                                  :label="$t('org_nm')"
                                  :items="orgList"
                                  :disabled="isInProcessing"
                                  v-model="selectedOrg">
                        </v-select>
                      </v-col>
                      <v-col cols="12" lg="4" class='pl-2 pr-2'>
                          <v-select dense cache-items hide-details outlined
                                    item-value="CODE"
                                    item-text="NAME"
                                    :label="$t('period')"
                                    :items="periodList"
                                    :disabled="isInProcessing"
                                    v-model="selectedPeriod">
                          </v-select>
                      </v-col>
                    </v-row>
                  </v-col>
                </v-row>

                <v-row>
                  <v-col cols="12" lg="12" align="left">
                    <v-row no-gutters>
                      <v-col cols="12" lg="3" class="pl-2 pr-2">
                        <v-text-field :disabled="isInProcessing"
                                      dense hide-details outlined class="light-blue lighten-4"
                                      :label="$t('emp_id')" v-model="selectedEmp" readonly @click='selectEmployee'>
                        </v-text-field>
                      </v-col>

                      <v-col cols="12" lg="1" class="pl-1">
                        <v-tooltip top>
                          <template v-slot:activator="{ on, attrs }">
                            <v-btn small icon tile color="primary" v-bind="attrs" v-on="on" @click="selectedEmp = ''; selectedEmpPK=null;" :disabled="isInProcessing">
                              <v-icon medium>mdi-eraser</v-icon>
                            </v-btn>
                          </template>
                          <span>Clear</span>
                        </v-tooltip>
                      </v-col>

                      <v-col cols="12" lg="4" class='pl-2 pr-2'>
                        <v-select dense cache-items hide-details outlined
                                  item-value="CODE"
                                  item-text="NAME"
                                  :label="$t('type')"
                                  :items="typeList"
                                  :disabled="isInProcessing"
                                  v-model="selectedList">
                        </v-select>
                      </v-col>

                      <v-col cols="12" lg="4" class='pl-2 pr-2' v-show="selectedList=='1'"> 
                          <BaseDatePicker default 
                                          v-model="selectedDate" 
                                          outlined :label="$t('date')" 
                                          class="px-0" >
                          </BaseDatePicker>

                      </v-col>

                      <v-col cols="12" lg="2" class='pl-2 pr-2' v-show="selectedList=='2'">                        
                          <BaseDatePicker default
                                          v-model="selectedFromDate"
                                          outlined :label="$t('from_date')"
                                          class="px-0">
                          </BaseDatePicker>
                      </v-col>

                      <v-col cols="12" lg="2" class='pl-2 pr-2' v-show="selectedList=='2'">
                          <BaseDatePicker default
                                          v-model="selectedToDate"
                                          outlined :label="$t('to_date')"
                                          class="px-0">
                          </BaseDatePicker>
                      </v-col>

                    </v-row>
                  </v-col>
                </v-row>

                <v-row no-gutters class="pt-30">
                  <v-col cols="12" lg="4"></v-col>
                  <v-col cols="12" lg="4" align="left" class="py-0 font-weight-bold">
                    <v-radio-group v-model="selectedProcess" class="my-0 pt-2">

                      <v-radio :label="$t('process_data')" value="1" color="red" class="pt-20"></v-radio>

                      <v-divider class="pb-5"></v-divider>
                      <v-radio :label="$t('delete_data')" value="2" color="red"></v-radio>

                      <v-divider class="pb-5"></v-divider>
                      <v-radio :label="$t('full_time')" value="3" color="red"></v-radio>

                    </v-radio-group>
                  </v-col>
                  <v-col cols="12" lg="4"></v-col>
                </v-row>

                <v-row>
                  <v-col cols="12" lg="4"></v-col>
                  <v-col cols="12" lg="2" align="center">
                    <v-btn small class="subtitle-1 primary-gradient white--text py-1" @click="onProcessConfirm('PROCESS')" :disabled="isInProcessing">
                      {{$t('process')}}
                    </v-btn>
                  </v-col>
                  <!--<v-col cols="12" lg="1" align="left">
                    <v-btn small class="subtitle-1 primary-gradient white--text py-1"  color="red" @click="onProcessConfirm('STOP')" :disabled="isNotProcessing">
                      {{$t('stop')}}
                    </v-btn>
                  </v-col>-->
                  <v-col cols="12" lg="3">
                    <span class="red--text">{{ processStatus }}</span>
                  </v-col>
                  <v-col cols="12" lg="2" class=" pr-5">
                    <v-progress-linear color="red darken-2" indeterminate rounded height="15" v-if="!isNotProcessing||!isStop"></v-progress-linear>
                  </v-col>
                </v-row>

              </v-col>
            </v-row>

          </v-card>
        </v-card>

        <v-card outlined tile v-resize="onResize" v-show="selectedTab == 'tab2'" width="1000">

          <v-card width="1000">
            <v-card-title class="subtitle-1 primary-gradient white--text py-1">
              <v-spacer></v-spacer>
              <span>{{ $t('import data') }}</span>
              <v-spacer></v-spacer>
            </v-card-title>

            <v-row>

              <v-col cols="12" lg="12" align="left">

                <v-row no-gutters>
                  <v-col cols="12" lg="12">
                    <v-row no-gutters>
                      <v-col cols="12" lg="8" class='pl-2 pr-2'>
                        
                      </v-col>
                      <v-col cols="12" lg="4" class='pl-2 pr-2'>
                       
                      </v-col>
                      <v-col cols="12" lg="4" class='pl-2 pr-2'>
                      
                      </v-col>
                    </v-row>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>


            <v-row align="center" no-gutters>
              <v-col cols="12" lg="12" class='pl-2 pr-2'>
                <v-card outlined tile>
                  <hr-grid ref='idGrid'
                                 :editable="true" :multiselect='false'
                                 :gridfilter='false' :height="limitHeight"
                                 :header="header" @rownum="setRowNum"></hr-grid>
                </v-card>
              </v-col>
            </v-row>

          </v-card>
        </v-card>

      </v-col>
    </v-row>
    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBackData="onReturnEmp" :multiSelectMode="false"></employee-dialog>
    <action-confirm v-if="actionDialog" @onCloseDialog="actionDialog = false" @onConfirm="onProcess" :action='actionProcess'></action-confirm>
  </v-container>
</template>

<script>
  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  //import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import EmployeeDialog from '@/components/dialog/EmployeeDialog';
  import commonDialog from '@/components/dialog/CommonCodeDialog';
  import DatePicker from '@/components/control/DatePicker';
  import ActionConfirm from '@/components/dialog/ActionConfirmDialog';
  import moment from "moment";
  import Swal from 'sweetalert2/dist/sweetalert2.js'
  import 'sweetalert2/src/sweetalert2.scss'


  export default {
    layout: 'default',
    middleware: 'user',

    components: {
      'hr-grid': HRBasicGrid,
      //'hr-basic-filter': HRBasicFilter,
      'employee-dialog': EmployeeDialog,
      'common-code-dialog': commonDialog,
      'date-picker': DatePicker,
      'action-confirm': ActionConfirm,
    },

    data: () => ({
      selectedTab: 'tab1',
      employeeDialog: false,
      commonCodeDialog: false,

      isDisabled: true,
      isNotProcessing: true,
      isInProcessing: false,
      firstLoad: false,
      isDisplay1: true,
      isDisplay2: true,

      isStop:true,

      actionProcess: '',
      actionDialog: false,

      processStatus: '',

      selectedEmp: '',
      selectedEmpPK: null,

      //TAB1----------------
      rowNum: 0,
      header1: [],
      selectedCompany: '',

      companyList: [],
      selectedCompany: 'ALL',

      orgList: [],
      selectedOrg: '',

      selectedEmp: '',
      selectedEmpPK: null,
      selectedSysDate: '',

      selectedDate: "",
      selectedFromDate: "",
      selectedToDate: "",

      typeList: [],
      selectedList: 'date',
      periodList: [],
      selectedPeriod: "",

      selectedProcess: '1',

      //TAB2-----------------
      rowNum2: 0,
      header: [],
      rowNum: 0,
      parentCode: '',

      


    }),

    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 300 },

    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.prepareCommonData();
      this.createHeader();
    },
    mounted() {
      //this.getMenuList()
      //this.initOject();
      this.getCompanyList();
      this.getOrgList();
      //this.prepareCommonData();

    },

    watch: {
      selectedCompany(value) {
        if (value && this.isProcess == false) {
          this.isProcess = true;
        }
      },

      selectedList(value) {
          if (value) {
              console.log(value);
          if (this.selectedList == '2') {
            ////console.log'ádasdasd');
            this.isDisplay2 = false;
            this.isDisplay1 = true;
          }
          else {
            this.isDisplay2 = true;
            this.isDisplay1 = false;
          }
        }
      },


    },

    methods: {

      async prepareCommonData() {
        this.typeList = [
          { CODE: 1, NAME: this.$t("date") },
          { CODE: 2, NAME: this.$t("period") },
        ];
            this.selectedList = this.typeList[0].CODE;
            this.periodList = await this._getCommonCode('HR0030', this.user.TCO_COMPANY_PK);
            //this.periodList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });

            this.selectedPeriod = this.periodList[0].CODE;
            this.selectedList = this.typeList[0].CODE;
      },
      async getCompanyList() {
        const dso = {
          type: 'list',
          selpro: 'SYS_SEL_LIST_COMPANY',
          para: [this.user.PK]
        }
        const result = await this._dsoCall(dso, 'select', false)
        if (result) {
          this.companyList = result;
        } else {
          this.companyList = []
        }
      },

      async getOrgList() {

          this.orgList = await this._getOrgByUser(this.user.PK);
          this.selectedOrg = this.orgList[0].PK;
      },

      //onProcessConfirm(action) {

      //  this.actionProcess = action;
      //  this.actionDialog = true;

      //},

      async onProcessConfirm(action) {

        this.actionProcess = action;
        //this.actionDialog = true;

        let promise = Swal.fire({
          icon: 'question',
          title: this.$t('do_you_want_to' + '_' + action.toLowerCase()),
          showCancelButton: true,
          confirmButtonText: this.$t("yes"),
          cancelButtonText: this.$t("no")
        }).then((result) => {
          if (result.isConfirmed) {
            this.onProcess();
          }
        });

        await promise;

      },
     

      async onProcess() {
        if (this.actionProcess === 'PROCESS')
        {
          this.processStatus =  this.$t("processing_data");
          this.showButton(true);
          ////console.logthis.selectedProcess);
          var startDate;
          var endDate;
          let a;
          let listProcess = [];
          let next = true;
          let idx=0;
          let inProcessing = false;

          //debugger;
          if (this.selectedList == "2")
          {
            startDate = moment(String(this.selectedFromDate), "YYYYMMDD");
            endDate = (moment(String(this.selectedToDate), "YYYYMMDD")).add(1, 'days');            
          }
          else
          {
            startDate = moment(String(this.selectedDate), "YYYYMMDD");
            endDate = (moment(String(this.selectedDate), "YYYYMMDD")).add(1, 'days');    
          }
          ////console.logthis.selectedList);
          for (let d = startDate; d.isBefore(endDate); d.add(1, 'days'))
          {
            listProcess.push(d.format('YYYYMMDD'));
          }
          //debugger;
         

          if (this.selectedProcess == "1")//PROCESS DATA
          {
            while(next) {
                let rtn = 0;
                if(!inProcessing && idx < listProcess.length) {
                    let x = listProcess[idx];
                    let params = [x, this.selectedOrg, this.selectedCompany, this.selectedEmpPK, this.selectedPeriod];
                  inProcessing = true;
                  rtn = await this.onProcessTask('hr_pro_1020010_1', `${this.$t("step_1")} - ${x}`, params);

                  if (rtn<=0) {
                    this.processStatus = this.$t("process_fail_step_1");
                    next = false;
                    break;
                  }
                  
                  if (rtn = 10) {
                    rtn = await this.onProcessTask('hr_pro_1020010_2', `${this.$t("step_2")} - ${x}`, params);
                  } else {
                    this.processStatus = this.$t("process_fail_step_2");
                    next = false;
                    break;
                  }

                  if (rtn = 20) {
                    rtn = await this.onProcessTask('hr_pro_1020010_3', `${this.$t("step_3")} - ${x}`, params);
                  }
                  else {
                    this.processStatus = this.$t("process_fail_step_3");
                    next = false;
                    break;
                  }

                  if (rtn = 30) {
                    rtn = await this.onProcessTask('hr_pro_1020010_4', `${this.$t("step_4")} - ${x}`, params);
                  }
                  else {
                    this.processStatus = this.$t("process_fail_step_4");
                    next = false;
                    break;
                  }

                  if (rtn = 40) {
                    this.processStatus = this.$t("process_sucess");
                    
                  }
                
                  idx++;
                  inProcessing = false;

                  if(idx >= listProcess.length) {
                    next = false;
                    break;
                  }

                }
              }

              this.showButton(false);


          }

          else if (this.selectedProcess == "2")//DELETE DATA
          {


            while(next) {
                let rtn = 0;
                if(!inProcessing && idx < listProcess.length) {
                  let x = listProcess[idx];
                    let params = [x, this.selectedOrg, this.selectedCompany, this.selectedEmpPK, this.selectedPeriod];
                  inProcessing = true;
                  rtn = await this.onProcessTask('HR_pro_1020010_del', `${this.$t("delete_data")} - ${x}`, params);
                  if (rtn = 100) {
                    this.processStatus = this.$t("delete_data_sucess");
                    //console.logrtn + "--" + x);
                  } else {
                    this.processStatus = this.$t("delete_data_fail");
                    
                    next = false;
                    break;
                  }
                  idx++;
                  inProcessing = false;

                  if(idx >= listProcess.length) {
                    next = false;
                    break;
                  }
                }
              }
              this.showButton(false);

          }
          else if (this.selectedProcess == "3")//FULL TIME 
          {

              while(next) {
                let rtn = 0;
                if(!inProcessing && idx < listProcess.length) {
                  let x = listProcess[idx];
                    let params = [x, this.selectedOrg, this.selectedCompany, this.selectedEmpPK, this.selectedPeriod];
                  inProcessing = true;
                  rtn = await this.onProcessTask('HR_pro_1020010_full_time', `${this.$t("full_time_data")} - ${x}`, params);
                  if (rtn = 100) {
                    this.processStatus = this.$t("process_full_time_sucess");
                    
                    //console.logrtn + "--" + x);
                  } else {
                    this.processStatus = this.$t("process_full_time_fail");
                    next = false;
                    break;
                  }
                  idx++;
                  inProcessing = false;

                  if(idx >= listProcess.length) {
                    next = false;
                    break;
                  }

                }
              }
              this.showButton(false);
          }


        
        }
        if (this.actionProcess === 'STOP') {
          this.processStatus = this.$t("stop_process");
          this.showButton(false);
          this.isStop = true;
        }
      },

      async showButton(isInprocess) {

        this.isNotProcessing = !isInprocess;
        this.isInProcessing = isInprocess;
        this.isDisabled = isInprocess;
        if (this.selectedList == '2') {
          this.isDisplay2 = false;
          this.isDisplay1 = true;
        }
        else {
          this.isDisplay2 = true;
          this.isDisplay1 = false;
        }

      },

      async onProcessTask(proc, inProcess, params) {
        let rtn = -1;
        this.processStatus = inProcess;
        const dso = {
          type: 'process',
          updpro: proc,
          para: params
        }

        const result = await this._dsoCall(dso, 'process', false)
        if (result) {
          const rtn = result[0].RTN;
          return rtn;
        }
      },

      onReturnEmp(data) {
        if (data) {
          this.selectedEmp = data.EMP_ID + " - " + data.FULL_NAME;
          this.selectedEmpPK = data.PK;
        }
      },

      selectEmployee() {
        this.$refs.employeeDialog.dialogIsShow = true;
      },

      //TAB 2
      async createHeader() {

        //await this.prepareCommonData();

        this.header= [
          { title: "ID", field: "ID", type: "", width: 200 },
          { title: "FULL_NAME", field: "FULL_NAME", type: "", width: 200 },
          { title: "WORK_DT", field: "WORK_DT", type: "date" , width: 200 },
          { title: "TIME", field: "TIME", type: "", width: 200 },
          { title: "REMARK", field: "REMARK", type: "", width: 200  },
        ];

      },

      setRowNum(value) {
        this.rowNum = value;
      },

    }

  }



</script>
