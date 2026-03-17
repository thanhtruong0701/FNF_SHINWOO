<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
      <BaseTabs ref="tabs">
        <BaseTab  :name="$t('insurance')">
            <v-row no-gutters> 
                <v-col cols="12" lg="3" class="px-1 py-1">                   
                        <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" > </BaseSelect>
                </v-col>
                <v-col cols="12" lg="3" class="py-1">
                    <BaseDatePicker v-model="selectedMonth" month outlined default :label="$t('month')"></BaseDatePicker>
                </v-col>
                <v-col cols="12" lg="3" class="py-1">
                    <v-row no-gutters>
                        <v-col cols="12" lg="6" class="px-1">
                            <BaseDatePicker v-model="selectedFromDate" outlined start :label="$t('from')" readonly></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1">
                            <BaseDatePicker v-model="selectedToDate" outlined end :label="$t('to')" readonly></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>
                <v-col cols="12" lg="3" class="px-1 py-1" align="right">
                    <v-row no-gutters >
                        <v-spacer></v-spacer>
                        <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch" :disabled="isProcessing" />
                        <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" @onclick="onAdd" :disabled="isProcessing" />                    
                        <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onProcessConfirm('SAVE_DATA')" :disabled="isProcessing" />
                        <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onProcessConfirm('DELETE_DATA')" :disabled="isProcessing" />
                    </v-row>
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="12" lg="3" class="px-1 py-1">                   
                    <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('times')" :lstData="insTimeList" v-model="selectedInsTime" > </BaseSelect>
                </v-col>
                <v-col cols="12" lg="6" class="px-1 py-1">
                    <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('kind')" :lstData="insKindList" v-model="selectedInsKind" > </BaseSelect>
                </v-col>
                <v-col cols="12" lg="3" class="py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1">
                            <BaseDatePicker v-model="selectedCopyMonth" month outlined default :label="$t('copy_from_month')"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1">
                            <v-row no-gutters >                                
                                <BaseButton btn_type="icon" icon_type="copy" :btn_text="$t('copy')" @onclick="onProcessConfirm('COPY_DATA')" :disabled="isProcessing" />
                                <v-spacer></v-spacer>
                                <BaseButton btn_type="icon" icon_type="open" :btn_text="$t('open')" @onclick="onProcessConfirm('OPEN_DATA')" :disabled="isProcessing" />
                                <BaseButton btn_type="icon" icon_type="file_lock" :btn_text="$t('close')" @onclick="onProcessConfirm('CLOSE_DATA')" :disabled="isProcessing" />
                            </v-row>
                        </v-col>
                    </v-row>
                </v-col>
            </v-row>
            <v-row>               
                <BaseGridView ref='idGridIns' :headertype="1"  :multiselect='true' 
                :editable="true" 
                :height="limitHeight"
                :header="headerIns"
                ></BaseGridView>
            </v-row>        
        </BaseTab>
        <BaseTab  :name="$t('regulation')">
            <v-row no-gutters> 
                <v-col cols="12" lg="3" class="px-1 py-1">                   
                    <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany2" > </BaseSelect>    
                </v-col>
                <v-col cols="12" lg="3" class="py-1">
                    <v-row no-gutters>
                        <v-col cols="12" lg="6" class="px-1">
                            <BaseDatePicker v-model="selectedYear2" year outlined default :label="$t('year')"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1">
                            <BaseDatePicker v-model="selectedMonth2" month outlined default :label="$t('month')"></BaseDatePicker>
                        </v-col>
                    </v-row>                    
                </v-col>
                <v-col cols="12" lg="3" class="py-1">
                    <v-row no-gutters>
                        <v-col cols="12" lg="6" class="px-1">
                            <BaseDatePicker v-model="selectedFromDate2" outlined start :label="$t('from')" readonly></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1">
                            <BaseDatePicker v-model="selectedToDate2" outlined end :label="$t('to')" readonly></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>
                <v-col cols="12" lg="3" class="px-1 py-1" align="right">
                    <v-row no-gutters >
                        <v-spacer></v-spacer>
                        <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch2" :disabled="isProcessing" />
                        <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" @onclick="onAdd2" :disabled="isProcessing" />                    
                        <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onProcessConfirm('SAVE_DATA')" :disabled="isProcessing" />
                        <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onProcessConfirm('DELETE_DATA')" :disabled="isProcessing" />
                        <BaseButton btn_type="icon" icon_type="open" :btn_text="$t('open')" @onclick="onProcessConfirm('OPEN_DATA')" :disabled="isProcessing" />
                        <BaseButton btn_type="icon" icon_type="file_lock" :btn_text="$t('close')" @onclick="onProcessConfirm('CLOSE_DATA')" :disabled="isProcessing" />
                    </v-row>
                </v-col>
            </v-row>
            <v-row>                
                <BaseGridView :headertype="1" ref='idGridReg'
                :editable="true" :fixselectionmode="'singlecell'"
                :height="limitHeight2"
                :header="headerReg"
                ></BaseGridView>
            </v-row>
        </BaseTab>
      </BaseTabs>    
  </v-container>  
</template> 

<script>

  import DatePicker from '@/components/control/DatePicker';
  import Swal from 'sweetalert2/dist/sweetalert2.js'
  import 'sweetalert2/src/sweetalert2.scss'
  import moment from "moment";

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 

      'date-picker': DatePicker,
    },

    data: () => ({
        actionProcess:null,
        companyList:[], 
        insTimeList:[],
        insKindList:[],
        headerIns:[],
        headerReg:[],
        selectedCompany : null,
        selectedCompany2 : null,
        selectedYear2: null,
        selectedMonth: null,
        selectedMonth2: null,
        selectedCopyMonth:null,
        selectedFromDate: null,
        selectedToDate: null,
        selectedFromDate2: null,
        selectedToDate2: null,
        selectedInsTime: null,
        selectedInsKind:null,
    
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 300 },
      limitHeight2() { return this.windowHeight - 250 },
     
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.selectedCompany2 = this.user.TCO_COMPANY_PK;
      this.prepareCommonData();
      this.createHeader();
    },

    watch:{

        // selectedCompany(value)
        // {
        //     if(value )
        //     {
        //         this.selectPeriod = null;
        //         this.getSalaryPeriod();
        //     }
        // },

        selectedInsTime : function(value) {
            this.getInsKindList();
            this.getInsPeriod();
        },

        selectedMonth : function(value) {
            this.getInsPeriod();
        },

       

        selectedMonth2 : function(value) {
            let dtFrom = moment(value+"01") .format("YYYYMMDD");
            let dtTo = moment(dtFrom).endOf("month").format("YYYYMMDD");

            let p_year = moment(value) .format("YYYY");

            this.selectedFromDate2 = dtFrom;
            this.selectedToDate2 = dtTo;

        }
    },
   

    methods: {

        async prepareCommonData(){
            // await this.getCompanyList();
            this.companyList = await this._getCompanyByUser(this.user.PK);
            // await this.getSalaryPeriod();
            

            let parentCodes2 = [
                "HR0042","HR0041"
            ] ;

            let listCommonCode2 = await this._getCommonCode2( parentCodes2,  this.user.TCO_COMPANY_PK  );
            this.insTimeList = listCommonCode2[0];
            this.selectedInsTime = !!this.insTimeList  && this.insTimeList.length > 0 ? this.insTimeList[0].CODE : null;
            await this.getInsKindList();
        },

       
        async createHeader(){            

            this.headerIns = [
                { title: this.$t("month"),  field: "MONTH", editable: false,  type: "month", width: 250, alignment:"right"},
                { title: this.$t("from_dt"),  field: "FROM_DT", editable: true,  type: "date", width: 250},
                { title: this.$t("to_dt"),  field: "TO_DT", editable: true,  type: "date", width: 250},
                { title: this.$t("times"),  field: "TIMES", editable: true,  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.insTimeList}, width: 250},
                { title: this.$t("kind"),  field: "KIND", editable: true,  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.insKindList},  width: 300},
                { title: this.$t("close_yn"),  field: "CLOSE_YN", editable: false,  type: "boolean", width: 150},
                { title: this.$t("close_dt"),  field: "CLOSE_DT", editable: false,  type: "date", width: 250}
            ];

            this.headerReg = [
                { title: this.$t("month"),  field: "MONTH", editable: false,  type: "month", width: 250, alignment:"right"},
                { title: this.$t("from_dt"),  field: "FROM_DT", editable: true,  type: "date", width: 250},
                { title: this.$t("to_dt"),  field: "TO_DT", editable: true,  type: "date", width: 250},
                { title: this.$t("close_yn"),  field: "CLOSE_YN", editable: false,  type: "boolean", width: 250},
                { title: this.$t("close_dt"),  field: "CLOSE_DT", editable: false,  type: "date", width: 250}
            ];
            
        },

        
       

        async getInsKindList() {
            const dso = {
                type: 'list',
                selpro: 'hr_pro_1040010_ins_kind_list',
                para: [this.selectedCompany, this.selectedInsTime]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                this.insKindList = result;
                this.selectedInsKind = 'ALL';
            } else {
                this.insKindList = []
            }  
            await this.createHeader();          
        },

        async getInsPeriod() {
            const dso = {
                type: 'process',
                selpro: 'hr_pro_1040010_ins_from_to',
                para: [this.selectedCompany, 'INSURANCE PERIOD' , this.selectedInsTime, this.selectedMonth, this.selectedInsKind]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                let data = result[0];

                this.selectedFromDate = data["FROM_DT"];
                this.selectedToDate = data["TO_DT"];
            } 
        },

        //=====================TAB INSURANCE==================================
        async onProcessConfirm(action){
            this.actionProcess = action;

            let promise = Swal.fire({
                icon: 'question',
                title: this.$t('do_you_want_to'+'_'+action.toLowerCase()) ,
                showCancelButton: true,
                confirmButtonText: this.$t("yes"),
                cancelButtonText: this.$t("no")
            }).then((result) => {
                if (result.isConfirmed) {
                    this.onProcess();
                } 
            });

            await promise;
            //this.actionDialog = true;
        },

        onProcess(){
            let selectedTab= this.$refs.tabs.getActiveTabIndex();

            if(selectedTab === 0) {
                switch(this.actionProcess) { // TAB INS
                    case "SAVE_DATA":{
                        this.onSave();
                        break;
                    }
                    case "DELETE_DATA":{
                        this.onDelete();
                        break;
                    }
                    case "COPY_DATA":{
                        this.onCopy();
                        break;
                    }
                    case "OPEN_DATA":{
                        this.onOpen() ;
                        break;
                    }
                    case "CLOSE_DATA":{
                        this.onClose();
                        break;
                    }
                }
            } else if(selectedTab === 1) { // TAB REG
                switch(this.actionProcess) {
                    case "SAVE_DATA":{
                        this.onSave2();
                        break;
                    }
                    case "DELETE_DATA":{
                        this.onDelete2();
                        break;
                    }
                    case "OPEN_DATA":{
                        this.onOpen2() ;
                        break;
                    }
                    case "CLOSE_DATA":{
                        this.onClose2();
                        break;
                    }
                }
            }
        },

        async onSearch() {
            let pa = [ this.selectedCompany, this.selectedMonth, this.selectedInsTime, this.selectedInsKind ];
            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040010_ins',
                para: pa
            }

            this.$refs.idGridIns.onSearch(dso);
        },

        onAdd() {
            let pk = 0;
            if(this.selectedInsKind !== 'ALL') {
                let newRow = {
                    PK: pk,
                    _rowstatus: 'i'
                    , MONTH: moment(this.selectedMonth).format("MM-YYYY")
                    , FROM_DT: this.selectedFromDate
                    , TO_DT: this.selectedToDate
                    , TIMES: this.selectedInsTime
                    , KIND: this.selectedInsKind
                    , TCO_COMPANY_PK: this.selectedCompany
                };

                this.$refs.idGridIns.onAdd(newRow);
            } else {
                this.insKindList.forEach( x => {
                    if(x.CODE !== "ALL") {
                        let newRow = {
                            PK: --pk,
                            _rowstatus: 'i'
                            , MONTH: moment(this.selectedMonth).format("MM-YYYY")
                            , FROM_DT: this.selectedFromDate
                            , TO_DT: this.selectedToDate
                            , TIMES: this.selectedInsTime
                            , KIND: x.CODE
                            , TCO_COMPANY_PK: this.selectedCompany
                        };

                        this.$refs.idGridIns.onAdd(newRow);
                    }
                })
            }
            
        },

        async onSave() {
            let pa = [ this.selectedCompany, this.selectedMonth, this.selectedInsTime, this.selectedInsKind ];

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040010_ins',
                updpro: 'hr_upd_1040010_ins',
                para: pa,
                elname:[
                    "_rowstatus", "TCO_COMPANY_PK", "FROM_DT", "TO_DT", "MONTH", "TIMES", "KIND"
                ],
            };

            this.$refs.idGridIns.onSave(dso, true);
        },

        async onDelete() {
            let pa = [ this.selectedCompany, this.selectedMonth, this.selectedInsTime, this.selectedInsKind ];

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040010_ins',
                updpro: 'hr_upd_1040010_ins',
                para: pa,
                elname:[
                    "_rowstatus", "TCO_COMPANY_PK", "FROM_DT", "TO_DT", "MONTH", "TIMES", "KIND"
                ],
            };

            this.$refs.idGridIns.onDelete(dso, true);
        },

        async onCopy() {
            const dso = {
                type: 'process',
                selpro: 'hr_upd_1040010_ins_copy',
                para: [this.selectedCompany, this.selectedMonth, this.selectedCopyMonth, this.selectedInsTime]
            }
            const result = await this._dsoCall(dso, 'select', true)
            if (result) {
                this.onSearch();
            } 
        }, 

        async onOpen() {
            const dso = {
                type: 'process',
                selpro: 'hr_pro_1040010_ins_open_close',
                para: [this.selectedCompany, this.selectedMonth, this.selectedInsTime, 'OPEN']
            }
            const result = await this._dsoCall(dso, 'select', true)
            if (result) {
                this.onSearch();
            } 
        },

        async onClose() {
            const dso = {
                type: 'process',
                selpro: 'hr_pro_1040010_ins_open_close',
                para: [this.selectedCompany, this.selectedMonth, this.selectedInsTime, 'CLOSE']
            }
            const result = await this._dsoCall(dso, 'select', true)
            if (result) {
                this.onSearch();
            } 
        },
        

        //=====================END TAB INSURANCE==================================



        //=====================TAB REGULATION==================================
        

        async onSearch2() {
            let pa = [ this.selectedCompany2, this.selectedYear2];
            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040010_regulation',
                para: pa
            }

            this.$refs.idGridReg.onSearch(dso);
        },

        async onAdd2() {
            let newRow = {
                _rowstatus: 'i'
                , MONTH: this.selectedMonth2
                , FROM_DT: this.selectedFromDate2
                , TO_DT: this.selectedToDate2
                , TCO_COMPANY_PK: this.selectedCompany2
            };

            this.$refs.idGridReg.onAdd(newRow);
        },

        async onSave2() {
            let pa = [ this.selectedCompany2, this.selectedYear2];

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040010_regulation',
                updpro: 'hr_upd_1040010_regulation',
                para: pa,
                elname:[
                    "_rowstatus", "TCO_COMPANY_PK", "MONTH", "FROM_DT", "TO_DT"
                ],
            };

            this.$refs.idGridReg.onSave(dso, true);
        },

        async onDelete2() {
            let pa = [ this.selectedCompany2, this.selectedYear2];

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040010_regulation',
                updpro: 'hr_upd_1040010_regulation',
                para: pa,
                elname:[
                    "_rowstatus", "TCO_COMPANY_PK", "MONTH", "FROM_DT", "TO_DT"
                ],
            };

            this.$refs.idGridReg.onDelete(dso, true);
        },

        async onOpen2() {
            this.$refs.idGridReg.onSet("FLAG", 'OPEN', true);
            let pa = [ this.selectedCompany2, this.selectedYear2];

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040010_regulation',
                updpro: 'hr_pro_1040010_reg_open_close',
                para: pa,
                elname:[
                    "_rowstatus", "TCO_COMPANY_PK", "MONTH","FLAG"
                ],
            };

            this.$refs.idGridReg.onSave(dso, true);
        },

        async onClose2() {
            this.$refs.idGridReg.onSet("FLAG", 'CLOSE', true);
            let pa = [ this.selectedCompany2, this.selectedYear2];

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040010_regulation',
                updpro: 'hr_pro_1040010_reg_open_close',
                para: pa,
                elname:[
                    "_rowstatus", "TCO_COMPANY_PK", "MONTH","FLAG"
                ],
            };

            this.$refs.idGridReg.onSave(dso, true);
        }
        

        //=====================END TAB REGULATION==================================

    } 


  }
</script>
