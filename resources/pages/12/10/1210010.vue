<template>
  <v-container fluid class="px-0 pt-0"  v-resize="onResize">
       <v-row class="px-4 py-1"  align="center" justify="center">
            <v-col cols="12" lg="2" class="py-1 px-1">
                <v-select dense hide-details outlined
                    item-value="PK" item-text="TEXT" :label="$t('organization')"
                    :items="lstOrg" v-model="selectedOrg"
                    class="white"></v-select>
            </v-col>
            <v-col cols="12" lg="2" class="py-1 px-1">
                <v-select dense hide-details outlined
                    item-value="CODE" item-text="NAME" :label="$t('search')"
                    :items="lstDateType" v-model="selectedDateType"
                    class="white"></v-select>
            </v-col>

            <v-col cols="12" lg="2" class="px-0 py-1">
                <v-row no-gutters v-show="selectedDateType !=='period'  && selectedDateType !=='daily' ">
                    <v-col cols="12" :lg="selectedDateType ==='year' ? 12: 0" v-show="selectedDateType ==='year'" class="px-1 ">
                        <BaseDatePicker v-model="selectedYear" outlined  :label="$t('year')" default class="px-0" year ></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" :lg="selectedDateType ==='month' ? 12: 0" v-show="selectedDateType ==='month'" class="px-1 ">
                        <BaseDatePicker v-model="selectedMonth" outlined  :label="$t('month')" default class="px-0" month ></BaseDatePicker>
                    </v-col>
                </v-row>
                <v-row no-gutters v-show="selectedDateType ==='period'  || selectedDateType ==='daily'">
                    <v-col cols="12" :lg="selectedDateType ==='daily' ? 12 : 6" class="px-1 ">
                        <BaseDatePicker v-model="selectedFromDate" outlined  :label="selectedDateType ==='daily' ?  $t('date'): $t('from')" default class="px-0"></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" :lg="selectedDateType ==='daily' ? 0 : 6" class="px-1 " v-show="selectedDateType ==='period'">
                        <BaseDatePicker v-model="selectedToDate" outlined  :label="$t('to')" default class="px-0"></BaseDatePicker>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="2" class="px-1 py-1" >
                  <v-row no-gutters>
                      <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')"  @onclick="selectedDiv='ALL';onSearch()" />
                      <v-spacer></v-spacer>
                  </v-row>
            </v-col>
       </v-row>

        <v-row class="px-4 py-1"  align="center" justify="center">
            <v-col cols="12" lg="2" class="py-1 px-1 ">
                <v-card style="cursor: pointer;" :color="selectedDiv==='ALL' ? '#4a4a4a' : '#87bdff'" :class="selectedDiv==='ALL' ? 'white--text' : ''" 
                    @click="selectedDiv='ALL';if(clickTemp !== selectedDiv) onSearch();" 
                    @dblclick="popupEmpList('1', 'CURRENT');"
                >
                    <v-card-title align="center"  justify="center">
                        <v-spacer></v-spacer>
                        <span> <v-icon :class="selectedDiv==='ALL' ? 'white--text' : ''">mdi-account-check</v-icon>
                            {{$t("current_employee")}}
                            <br/>
                            <v-divider class="pb-2"></v-divider>
                            {{data1.CURRENT}}
                        </span>
                        <v-spacer></v-spacer>
                    </v-card-title>
                </v-card>
            </v-col>
            <v-col cols="12" lg="2" class="py-1 px-1">
                <v-card style="cursor: pointer;" :color="selectedDiv==='NEW' ? '#4a4a4a' : '#bbff87'" :class="selectedDiv==='NEW' ? 'white--text' : ''"  
                    @click="selectedDiv='NEW'"
                    @dblclick="popupEmpList('1', 'NEW');"
                >
                    <v-card-title align="center"  justify="center">
                        <v-spacer></v-spacer>
                        <span> <v-icon :class="selectedDiv==='NEW' ? 'white--text' : ''" >mdi-account-plus</v-icon>
                            {{$t("new_employee")}}
                            <br/>
                            <v-divider class="pb-2"></v-divider>
                            {{data1.NEW}}
                        </span>
                        <v-spacer></v-spacer>
                    </v-card-title>
                </v-card>
            </v-col>
            <v-col cols="12" lg="2" class="py-1 px-1 ">
                <v-card style="cursor: pointer;" :color="selectedDiv==='RESIGN' ? '#4a4a4a' : '#ffd587'" :class="selectedDiv==='RESIGN' ? 'white--text' : ''" 
                    @click="selectedDiv='RESIGN'"  
                    @dblclick="popupEmpList('1', 'RESIGN');"
                >
                    <v-card-title align="center"  justify="center">
                        <v-spacer></v-spacer>
                        <span> <v-icon :class="selectedDiv==='RESIGN' ? 'white--text' : ''" >mdi-account-remove</v-icon>
                            {{$t("resign_employee")}}
                            <br/>
                            <v-divider class="pb-2"></v-divider>
                            {{data1.LEFT}}
                        </span>
                        <v-spacer></v-spacer>
                    </v-card-title>
                </v-card>
            </v-col>
            <v-col cols="12" lg="2" class="py-1 px-1 ">
                <v-card style="cursor: pointer;" :color="selectedDiv==='MATERNITY' ? '#4a4a4a' : '#ff6b6b'" :class="selectedDiv==='MATERNITY' ? 'white--text' : ''"   
                    @click="selectedDiv='MATERNITY'"  
                    @dblclick="popupEmpList('1', 'MATERNITY');"
                >
                    <v-card-title align="center"  justify="center">
                        <v-spacer></v-spacer>
                        <span> <v-icon :class="selectedDiv==='MATERNITY' ? 'white--text' : ''">mdi-account-minus</v-icon>
                            {{$t("maternity_employee")}}
                            <br/>
                            <v-divider class="pb-2"></v-divider>
                            {{data1.MATERNITY}}
                        </span>
                        <v-spacer></v-spacer>
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>


        <v-row class="px-4 py-1"  align="center" justify="center">
            <v-col cols="12" lg="6" class="py-1 px-1 ">
                <BaseTabs>
                    <BaseTab :name="$t('summary_infomation')">
                        <v-row class="px-4 py-0"  >
                            <v-col cols="12" lg="2" class="py-1 px-1 ">
                                <v-card style="cursor: pointer;" align="center" justify="center" outlined @click="popupEmpList('2', 'PROBATION');">
                                    <v-spacer></v-spacer>
                                    <span class="font-weight-black"> 
                                        {{$t("probation")}}
                                        <br/> <v-divider class="pb-2"></v-divider>
                                        {{data2.PROBATION}}
                                    </span>
                                    <v-spacer></v-spacer>
                                </v-card>
                            </v-col>

                            <v-col cols="12" lg="2" class="py-1 px-1 ">
                                <v-card style="cursor: pointer;" align="center" justify="center" outlined @click="popupEmpList('2', 'REGULAR');">
                                    <v-spacer></v-spacer>
                                    <span class="font-weight-black"> 
                                        {{$t("regular")}}
                                        <br/> <v-divider class="pb-2"></v-divider>
                                        {{data2.REGULAR}}
                                    </span>
                                    <v-spacer></v-spacer>
                                </v-card>
                            </v-col>

                            <v-col cols="12" lg="2" class="py-1 px-1 ">
                                <v-card style="cursor: pointer;" align="center" justify="center" outlined @click="popupEmpList('2', 'DISCIPLINE');">
                                    <v-spacer></v-spacer>
                                    <span class="font-weight-black"> 
                                        {{$t("discipline")}}
                                        <br/> <v-divider class="pb-2"></v-divider>
                                        {{data2.DISCIPLINE}}
                                    </span>
                                    <v-spacer></v-spacer>
                                </v-card>
                            </v-col>

                            <v-col cols="12" lg="2" class="py-1 px-1 ">
                                <v-card style="cursor: pointer;" align="center" justify="center" outlined @click="popupEmpList('2', 'UNDER_18');">
                                    <v-spacer></v-spacer>
                                    <span class="font-weight-black"> 
                                        {{$t("under_18")}}
                                        <br/> <v-divider class="pb-2"></v-divider>
                                        {{data2.UNDER_18}}
                                    </span>
                                    <v-spacer></v-spacer>
                                </v-card>
                            </v-col>

                            <v-col cols="12" lg="2" class="py-1 px-1 ">
                                <v-card style="cursor: pointer;" align="center" justify="center" outlined @click="popupEmpList('2', 'MALE');">
                                    <v-spacer></v-spacer>
                                    <span class="font-weight-black"> 
                                        {{$t("male")}}
                                        <br/> <v-divider class="pb-2"></v-divider>
                                        {{data2.MALE}}
                                    </span>
                                    <v-spacer></v-spacer>
                                </v-card>
                            </v-col>

                            <v-col cols="12" lg="2" class="py-1 px-1 ">
                                <v-card style="cursor: pointer;" align="center" justify="center" outlined @click="popupEmpList('2', 'FEMALE');">
                                    <v-spacer></v-spacer>
                                    <span class="font-weight-black"> 
                                        {{$t("female")}}
                                        <br/> <v-divider class="pb-2"></v-divider>
                                        {{data2.FEMALE}}
                                    </span>
                                    <v-spacer></v-spacer>
                                </v-card>
                            </v-col>
                        </v-row>

                    </BaseTab>
                </BaseTabs>
            </v-col>

            <v-col cols="12" lg="6" class="py-1 px-1 ">
                <BaseTabs>
                    <BaseTab :name="$t('summary_by_senior')">
                        <v-row class="px-4 py-0"  >
                            <v-col cols="12" lg="2" class="py-1 px-1 ">
                                <v-card style="cursor: pointer;" align="center" justify="center" outlined @click="popupEmpList('2', 'UNDER_1');">
                                    <v-spacer></v-spacer>
                                    <span class="font-weight-black"> 
                                        {{`<1 ${$t("years")}`}}
                                        <br/> <v-divider class="pb-2"></v-divider>
                                        {{data3.UNDER_1}}
                                    </span>
                                    <v-spacer></v-spacer>
                                </v-card>
                            </v-col>

                            <v-col cols="12" lg="2" class="py-1 px-1 ">
                                <v-card style="cursor: pointer;" align="center" justify="center" outlined @click="popupEmpList('2', 'UNDER_2');">
                                    <v-spacer></v-spacer>
                                    <span class="font-weight-black"> 
                                         {{`1 to <2 ${$t("years")}`}}
                                        <br/> <v-divider class="pb-2"></v-divider>
                                        {{data3.UNDER_2}}
                                    </span>
                                    <v-spacer></v-spacer>
                                </v-card>
                            </v-col>

                            <v-col cols="12" lg="2" class="py-1 px-1 ">
                                <v-card style="cursor: pointer;" align="center" justify="center" outlined @click="popupEmpList('2', 'UNDER_3');">
                                    <v-spacer></v-spacer>
                                    <span class="font-weight-black"> 
                                        {{`2 to <3 ${$t("years")}`}}
                                        <br/> <v-divider class="pb-2"></v-divider>
                                        {{data3.UNDER_3}}
                                    </span>
                                    <v-spacer></v-spacer>
                                </v-card>
                            </v-col>

                            <v-col cols="12" lg="2" class="py-1 px-1 ">
                                <v-card style="cursor: pointer;" align="center" justify="center" outlined @click="popupEmpList('2', 'UNDER_4');">
                                    <v-spacer></v-spacer>
                                    <span class="font-weight-black"> 
                                        {{`3 to <4 ${$t("years")}`}}
                                        <br/> <v-divider class="pb-2"></v-divider>
                                        {{data3.UNDER_4}}
                                    </span>
                                    <v-spacer></v-spacer>
                                </v-card>
                            </v-col>

                            <v-col cols="12" lg="2" class="py-1 px-1 ">
                                <v-card style="cursor: pointer;" align="center" justify="center" outlined @click="popupEmpList('2', 'UNDER_5');">
                                    <v-spacer></v-spacer>
                                    <span class="font-weight-black"> 
                                        {{`4 to <5 ${$t("years")}`}}
                                        <br/> <v-divider class="pb-2"></v-divider>
                                        {{data3.UNDER_5}}
                                    </span>
                                    <v-spacer></v-spacer>
                                </v-card>
                            </v-col>

                            <v-col cols="12" lg="2" class="py-1 px-1 ">
                                <v-card style="cursor: pointer;" align="center" justify="center" outlined @click="popupEmpList('2', 'OVER_5');">
                                    <v-spacer></v-spacer>
                                    <span class="font-weight-black"> 
                                        {{`>=5 ${$t("years")}`}}
                                        <br/> <v-divider class="pb-2"></v-divider>
                                        {{data3.OVER_5}}
                                    </span>
                                    <v-spacer></v-spacer>
                                </v-card>
                            </v-col>
                        </v-row>
                    </BaseTab>
                </BaseTabs>
            </v-col>
        </v-row>


        <v-row class="px-4 py-1"  align="center" justify="center">
            <v-col cols="12" lg="6" class="py-1 px-1 ">
                <BaseTabs>
                    <BaseTab :name="$t('summary_by_position')">
                        <v-row class="px-1">
                            <hr-grid ref='idGridPos'  :height="limitHeight" :header="headerPos" :editable="false" :multiselect="false" @onCellDblClick="posClick" ></hr-grid>
                        </v-row>
                    </BaseTab>
                </BaseTabs>
            </v-col>

            <v-col cols="12" lg="6" class="py-1 px-1 ">
                <BaseTabs>
                    <BaseTab :name="$t('summary_by_organization')">
                        <v-row class="px-1">
                            <hr-grid ref='idGridOrg'  :height="limitHeight" :header="headerOrg" :editable="false" :multiselect="false" @onCellDblClick="orgClick"  ></hr-grid>
                        </v-row>
                    </BaseTab>
                </BaseTabs>
            </v-col>
        </v-row>
    <HREmpList ref="EmpList"></HREmpList>
  </v-container>  
</template> 






<script>
import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import HREmpList from '@/components/part/12/10/1210010_emp_list.vue';

import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'
import moment from "moment";

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-basic-filter' :HRBasicFilter ,
      'HREmpList' :HREmpList ,
    },

    data: () => ({
        lstOrg:[],
        lstDateType:[],
        headerPos:[],
        headerOrg:[],

        selectedOrg:null,
        selectedDateType: 'daily',
        selectedFromDate:null, 
        selectedToDate:null,
        selectedYear:null,
        selectedMonth:null,

        clickTemp:'ALL',
        selectedDiv:'ALL',


        data1:{
            CURRENT: 0,
            NEW: 0,
            LEFT: 0,
            MATERNITY:0
        },

        data2:{
            PROBATION: 0,
            REGULAR: 0,
            DISCIPLINE: 0,
            UNDER_18:0,
            FEMALE:0,
            MALE:0
        },

        data3:{
            UNDER_1: 0,
            UNDER_2: 0,
            UNDER_3: 0,
            UNDER_4:0,
            UNDER_5:0,
            OVER_5:0
        }
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight / 2 },
     
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.createHeader();
    },

    watch:{
        selectedDateType(val) {
            if(val === "daily") {
                this.selectedFromDate = moment().format('YYYYMMDD');
                this.selectedToDate = moment().format('YYYYMMDD');
            }  else if(val ==='period') {
                this.selectedMonth = moment().format('YYYYMM');
                this.changePeriod('month');
            } else {
                this.changePeriod(val);
            }
        },
        selectedFromDate(val) {
            if(this.selectedDateType ==="daily") {
                this.selectedToDate = val;
            }
        },
        selectedMonth(val) {
            this.changePeriod('month');
        },
        selectedYear(val) {
            this.changePeriod('year');
        },
        selectedDiv(val) {
            if(val !=='ALL')
                this.onSearch();
        }
    },


   
    methods: {

        changePeriod(obj) {
            if(obj === 'month') {
                let value = this.selectedMonth;
                let dtFrom = moment(value+"01") .format("YYYYMMDD");
                let dtTo = moment(dtFrom).endOf("month").format("YYYYMMDD");

                this.selectedFromDate = dtFrom;
                this.selectedToDate = dtTo;
            } else if(obj === 'year') {
                this.selectedFromDate = this.selectedYear + '0101';
                this.selectedToDate = this.selectedYear + '1231';
            }

        }, 
      
        async prepareCommonData(){
            let parentCodes = [
                "HR0003"
            ] ;
            this.lstOrg = await this._getOrgByUser(this.user.PK);

            this.selectedOrg = this.lstOrg[0].PK;

            this.lstDateType =  [
                { CODE: "daily", NAME: this.$t("daily") },
                { CODE: "month", NAME: this.$t("month") },
                { CODE: "year", NAME: this.$t("year") },
                { CODE: "period", NAME: this.$t("period") },
            ];

            this.selectedFromDate = moment().format('YYYYMMDD');

        },

        async createHeader(){

            await this.prepareCommonData();

            this.headerPos = [
                { title: this.$t("pos_type" )     , field:"POS_TYPE"          , editable: false  , type: "", width: 200},
                { title: this.$t("male" )     , field:"MALE"          , editable: false  , type: "", width: 150},
                { title: this.$t("female" )     , field:"FEMALE"          , editable: false  , type: "", width: 150},
                { title: this.$t("total" )     , field:"TOTAL"          , editable: false  , type: "", width: 150},
            ];

            this.headerOrg = [
                { title: this.$t("organization" )     , field:"ORGANIZATION", editable: false  , type: "", width: 200},
                { title: this.$t("male" )     , field:"MALE"                , editable: false  , type: "", width: 150},
                { title: this.$t("female" )     , field:"FEMALE"            , editable: false  , type: "", width: 150},
                { title: this.$t("total" )     , field:"TOTAL"              , editable: false  , type: "", width: 150},
            ];

            this.onSearch();
           
        },

        async onSearch() {
            

            let pa = [this.selectedOrg,  this.selectedFromDate, this.selectedToDate];

            const dso = {
            type: 'grid',
            selpro: 'hr_sel_1210010_data1_nocache',
            para: pa
            }

            const result = await this._dsoCall(dso, 'select', false)
            if(result) {
                this.data1 = result[0];
                await this.onSearchTabInfo();
                await this.onSearchTabSenior();
                await this.onSearchTabPos();
                await this.onSearchTabORG();
                this.clickTemp = this.selectedDiv;
            } 
        },

        async onSearchTabInfo(){
            let pa = [this.selectedOrg,  this.selectedFromDate, this.selectedToDate,this.selectedDiv];

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1210010_tab_inf_nocache',
                para: pa
            }

            const result = await this._dsoCall(dso, 'select', false)
            if(result) {
                this.data2 = result[0];
            } else {
                this.data2={
                    PROBATION: 0,
                    REGULAR: 0,
                    DISCIPLINE: 0,
                    UNDER_18:0,
                    FEMALE:0,
                    MALE:0
                }
            }
        },

        async onSearchTabSenior(){
            let pa = [this.selectedOrg,  this.selectedFromDate, this.selectedToDate,this.selectedDiv];

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1210010_tab_sen_nocache',
                para: pa
            }

            const result = await this._dsoCall(dso, 'select', false)
            if(result) {
                this.data3 = result[0];
            } else {
                this.data3={
                    UNDER_1: 0,
                    UNDER_2: 0,
                    UNDER_3: 0,
                    UNDER_4:0,
                    UNDER_5:0,
                    OVER_5:0
                }
            }
        },

        async onSearchTabPos(){
            let pa = [this.selectedOrg,  this.selectedFromDate, this.selectedToDate,this.selectedDiv];

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1210010_tab_pos_nocache',
                para: pa
            }

            this.$refs.idGridPos.onSearch(dso);
        },

        async onSearchTabORG(){
            let pa = [this.selectedOrg,  this.selectedFromDate, this.selectedToDate,this.selectedDiv, this.user.PK];

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1210010_tab_org_nocache',
                para: pa
            }

            this.$refs.idGridOrg.onSearch(dso);
        },

        popupEmpList(_selectedTab, _selectedDiv, _selectedCode = '00', _selectedCol = null){
            let searchData ={
                tab: _selectedTab,
                div: _selectedDiv,
                code: _selectedCode,
                col: _selectedCol,

                org:this.selectedOrg,
                from:this.selectedFromDate,
                to: this.selectedToDate,
                div0: this.selectedDiv,
                user: this.user.PK
            };
            this.$refs.EmpList.searchData = searchData;
            this.$refs.EmpList.dialogIsShow = true;
        },

        posClick(column, datas) {
            let col = column.dataField;
            let code = datas.CODE;

            this.popupEmpList('3', '', code, col);
        },

        orgClick(column, datas) {
            let col = column.dataField;
            let code = datas.PK;

            this.popupEmpList('4', '', code, col);
        },
       
    } 


  }
</script>
