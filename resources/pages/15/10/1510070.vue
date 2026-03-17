<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
         
    
                    <v-row class="px-6 py-0" >
                            <v-col cols="12" lg="1" class='px-1'>
                                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="typeList" v-model="selectedType"> </BaseSelect>
                            </v-col>

                            <v-col cols="12" lg="2" class='px-1'>
                                <v-row no-gutters>
                                    <v-col cols="12" lg="6" class="pr-1">
                                        <BaseDatePicker v-model="selectedYear" year default outlined :label="$t('year')" class="px-0" :clearable="false" v-bind:readonly.sync="isDisplay1"></BaseDatePicker>
                                    </v-col>
                                    <v-col cols="12" lg="6" class="pl-1">
                                        <BaseDatePicker v-model="selectedMonth" month default outlined :label="$t('month')" class="px-0" :clearable="false" v-bind:readonly.sync="isDisplay3"></BaseDatePicker>
                                    </v-col>
                                </v-row>
                            </v-col>

                            <v-col cols="12" lg="3" class='px-1'>
                                <BaseDatePicker v-model="selectedFromDate" default outlined :label="$t('from_date')" class="px-0" :clearable="false" v-bind:readonly.sync="isDisplay2"></BaseDatePicker>
                            </v-col>

                            <v-col cols="12" lg="3" class='px-1'>
                                <BaseDatePicker v-model="selectedToDate" default outlined :label="$t('to_date')" class="px-0" :clearable="false" v-bind:readonly.sync="isDisplay2"></BaseDatePicker>
                            </v-col>

                           
                            <v-col cols="12" lg="3" class='px-1'>
                                <table width="100%" cellspacing="0" cellspading="0">
                                    <tr>
                                        <td> <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="reportList" v-model="selectedReport"> </BaseSelect></td>
                                        <td width="25px"><BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="onReport" v-bind:disabled.sync="isProcessing" /></td>
                                    </tr>
                                </table>
                            </v-col>
                    </v-row>

                    <v-row class="px-6 py-0">
                         <v-col cols="12" lg="3" class='px-1 py-0'>
                                <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList" v-model="selectedOrg"
                                                prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                                @click:prepend-inner="openOrgList"> </BaseSelect>
                         </v-col>
                        <v-col cols="12" lg="3" class='px-1 py-0'>
                                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('recruitment_master')" :lstData="masterList" v-model="selectedMaster"> </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="3" class='px-1 py-0'>
                                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('recruitment_detail')" :lstData="detailList" v-model="selectedDetail"> </BaseSelect>
                        </v-col>

                    </v-row>
                  
    <OrganizationDialog ref="orgDialog" :height="400" @callback="callbackOrg"></OrganizationDialog>

    </v-container>
</template>






<script>
   
import OrganizationDialog from '@/components/dialog/OrganizationDialog.vue';
import moment from "moment";
   

    export default {
        layout: 'default',
        middleware: 'user',

        components: {
             OrganizationDialog
        },

        data: () => ({

            companyList: [],
            selectedCompany:'',

            orgList:[],
            selectedOrg:'',

            selectedType: '',
            typeList: [],

            isDisplay1: false,
            isDisplay2: true,
            isDisplay3: true,
            isDisplay4: false,
            isDisplay5: false,

            selectedFromDate: '',
            selectedToDate: '',
            selectedMonth:null,
            selectedYear: '',

            detailList:[],
            selectedDetail:'',
            masterList:[],
            selectedMaster:'',
            
            selectedReport:'',
            reportList:[],

  

        }),

        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 260 },

        },

        created() {
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            this.getOrgList() ;
            this.prepareCommonData();

            let reportjs = require("./js/1510070.js");
            if(!!reportjs) {
                    Object.assign(this, reportjs.default);
            }
            
        },

        watch: {
            
            selectedType(value) {
                //console.log(value)
                if (value) {
                    if (value == 1) {
                        this.isDisplay1 = false;
                        this.isDisplay2 = true;
                        this.isDisplay3 = true;
                    }

                    if (value == 2) {
                        this.isDisplay1 = true;
                        this.isDisplay2 = false;
                        this.isDisplay3 = true;
                        
                    }

                    if (value == 3) {
                        this.isDisplay1 = true;
                        this.isDisplay2 = true;
                        this.isDisplay3 = false;

                        this.selectedFromDate = moment(this.selectedMonth+"01", 'YYYYMMDD').startOf('month').format('YYYYMMDD');
                        this.selectedToDate = moment(this.selectedMonth+"01", 'YYYYMMDD').endOf('month').format('YYYYMMDD');
                    }
                }
            },

            selectedMonth(value) {
                if(this.selectedType == 3) {
                    this.selectedFromDate = moment(value+"01", 'YYYYMMDD').startOf('month').format('YYYYMMDD');
                    this.selectedToDate = moment(value+"01", 'YYYYMMDD').endOf('month').format('YYYYMMDD');
                }
            }
        },



        methods: {

            async prepareCommonData() {
                
                this.selectedCompany = this.user.TCO_COMPANY_PK;
                let parentCodes = ["HR0145","HR0157","HR0007","HR0014"] ;
                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );

                this.typeList = [
                    { CODE: 1, NAME: this.$t("year") },
                    { CODE: 3, NAME: this.$t("month") },
                    { CODE: 2, NAME: this.$t("period") },
                ];

                this.getOrgList();

                let dso =  {type: 'grid', selpro: 'HR_1510070_REC_MASTER_LIST'};
                const result = await this._dsoCall(dso, 'select', true);
                if(result) {
                     this.masterList = result;
                     }
                this.masterList.unshift({ CODE:'ALL', NAME:this.$t("Select_All") });

                let dsodetail =  {type: 'grid', selpro: 'HR_1510070_REC_DETAIL_LIST'};
                const resultdetail = await this._dsoCall(dsodetail, 'select', true);
                if(result) {
                     this.detailList = resultdetail;
                     }
                this.detailList.unshift({ CODE:'ALL', NAME:this.$t("Select_All") });

                this.reportList = await this._getReportList('1510070', '', this.user.TCO_COMPANY_PK);

            },


            async getOrgList() 
                {
                    this.orgList = await this._getOrgByUser(this.user.PK); 
                    this.selectedOrg = this.orgList.length > 0 ?  this.orgList[0].PK : this.selectedOrg;

                },

             openOrgList(){
                    this.$refs.orgDialog.dialogIsShow = true;
                },

             callbackOrg(data) {
                if(data) {
                    this.selectedOrg = data.PK;
                }
            },


            async onReport(){
                let report_no = this.selectedReport;
                let reportInfo = this.reportList.find(x => x.CODE === report_no);
                let from_dt = this.selectedFromDate.replace(/[^0-9]/g, "");
                let to_dt = this.selectedToDate.replace(/[^0-9]/g, "");
                
                let paramSearch1 = [this.selectedOrg, this.selectedMaster,this.selectedDetail,from_dt , to_dt
                                    ];
                
                await this.print(this, reportInfo, paramSearch1 );
        
            },




        }


    }
</script>
