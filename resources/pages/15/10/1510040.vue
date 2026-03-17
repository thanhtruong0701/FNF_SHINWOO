<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row class="px-6 py-2">
                <v-col cols='12' lg='3' class="px-2 py-0">
                       <BaseSelect :outlined="true"  item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList" v-model="selectedOrg" 
                            prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                  @click:prepend-inner="openOrgList"> </BaseSelect>  
                </v-col>

                <v-col cols='12' lg='3' class="px-2 py-0">
                       <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="recruitStatusList" v-model="selectedRecruitStatus"  > </BaseSelect>  
                </v-col>

                <v-col cols='12' lg='3' class="px-2 py-0">
                       <BaseInput :outlined="true"  :clearable="false"  :label="$t('app_name_id')" v-model="selectedSearchApp" ></BaseInput>
                </v-col>

                <v-col cols='12' lg='3' class="px-2 py-0">
                    <v-row>
                        <v-spacer></v-spacer>
                            <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')"     @onclick="onSearch" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="default"  icon_type="save" :btn_text="$t('save')"     @onclick="onSave" v-bind:disabled.sync="isProcessing" />
                    </v-row>
                </v-col>
         </v-row>

         <v-row class="px-6 py-0">
            <v-col cols='12' lg='3' class="px-0 py-0">
                <v-row >
                    <v-col cols='12' lg='12' class="px-0 py-0">
                        <v-row class="px-6 py-1">
                            <v-col cols='12' lg='6' class="px-2 py-0">
                                <BaseDatePicker null v-model="selectedSubmitFrom" outlined  :label="$t('submit_from')"  ></BaseDatePicker>
                            </v-col>

                            <v-col cols='12' lg='6' class="px-2 py-0">
                                <BaseDatePicker null v-model="selectedSubmitTo" outlined  :label="$t('submit_to')"  ></BaseDatePicker> 
                            </v-col>
                        </v-row>    
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols='12' lg='3' class="px-0 py-0">
                <v-row >
                    <v-col cols='12' lg='12' class="px-0 py-0">
                        <v-row class="px-6 py-1">
                            <v-col cols='12' lg='6' class="px-2 py-0">
                                <BaseDatePicker null v-model="selectedPeriodFrom" outlined  :label="$t('period_from')"  ></BaseDatePicker>
                            </v-col>

                            <v-col cols='12' lg='6' class="px-2 py-0">
                                <BaseDatePicker null v-model="selectedPeriodTo" outlined  :label="$t('period_to')"  ></BaseDatePicker>
                            </v-col>
                        </v-row>    
                    </v-col>
                </v-row>
            </v-col>
         </v-row>


    <BaseGridView ref='idGrid' :headertype="1" :editable="true" :height="limitHeight" :header="header1" ></BaseGridView>   
    <OrganizationDialog ref="orgDialog" :height="400" @callback="callbackOrg"></OrganizationDialog>

    </v-container>
</template>






<script>
   
import OrganizationDialog from '@/components/dialog/OrganizationDialog.vue';
   
   

    export default {
        layout: 'default',
        middleware: 'user',

        components: {
             OrganizationDialog
        },

        data: () => ({

            companyList: [],
            selectedCompany:'',

            header1:[],
            
            orgList:[],
            selectedOrg:'',

            recruitStatusList:[],
            selectedRecruitStatus:'',

            selectedSearchApp:'',

            selectedSubmitFrom:'',
            selectedSubmitTo:'',
            selectedPeriodFrom:'',
            selectedPeriodTo:'',

            allowanceList:[],

            dsoManage: {
                type: 'grid',
                selpro: 'HR_1510040_SEL_APPROVAL',
                updpro: 'HR_1510040_UPD_APPROVAL',
                elname: [
                    "_rowstatus", "PK", "APPROVER_NOTE","APP_STATUS","DETAIL_APPROVER_NOTE","THR_REC_REQUEST_DETAIL_PK"
                ],
            },     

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
            
        },



        methods: {

            async prepareCommonData() {
                
                this.selectedCompany = this.user.TCO_COMPANY_PK;
                let parentCodes = ["HR0145","HR0157"] ;
                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );

                let statusTempList =[];
                statusTempList = listCommonCode[0];
                //this.recruitStatusList = listCommonCode[0];
                for (let i=0;i<statusTempList.length;i++)
                {
                    if (statusTempList[i].CODE !=='01'){
                            this.recruitStatusList.unshift (statusTempList[i]);
                    }
                }
                this.recruitStatusList.unshift({ CODE:'ALL', NAME:this.$t("Select_All") });

                this.allowanceList = listCommonCode[1];



                this.createHeader();

            },

            async getOrgList() 
                {
                    this.orgList = await this._getOrgByUser(this.user.PK); 
                    this.selectedOrg = this.orgList.length > 0 ?  this.orgList[0].PK : this.selectedOrg;
                

                },

            async createHeader() {

                this.header1 = [
                    { title: ("applicant_no"), field: "APP_NO", editable: false, type: "" , fixed: true},
                    { title: ("applicant_id"), field: "EMP_ID", editable: false, type: "" , fixed: true},
                    { title: ("applicant_name"), field: "FULL_NAME", editable: false, type: "" , fixed: true},
                    { title: ("organization"), field: "ORG_NM", editable: false, type: "" , fixed: true},
                    { title: ("from"), field: "FROM_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("to"), field: "TO_DT", editable: true,type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("master_remark"), field: "REQUEST_APPROVER_NOTE", editable: false, type: "" },
                    { title: ("description"), field: "NOTE", editable: false, type: "" },
                    { title: ("summitted_date"), field: "SUBMIT_DT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("status"), field: "APP_STATUS", editable: true, type: "list"   ,datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.recruitStatusList } },
                    { title: ("employee(s)"), field: "REQ_NUM", editable: true, type: "" },
                    { title: ("position"), field: "POS_TYPE", editable: true, type: "" },
                    { title: ("education"), field: "EDU_TYPE", editable: true, type: ""},
                    { title: ("experience_year"), field: "EXPERIENCE_YEAR", editable: true, type: "" },
                    { title: ("language"), field: "LANG_TYPE", editable: true, type: "" },
                    { title: ("language_certificate"), field: "LANG_RESULT", editable: true, type: "" },
                    { title: ("compu_skill"), field: "COMPUTER_SKILL", editable: true, type: "" },
                    { title: ("other"), field: "OTHER", editable: true, type: "" },
                    { title: ("remark_detail"), field: "REMARK", editable: true, type: "" },
                    { title: ("approver_remark"), field: "DETAIL_APPROVER_NOTE", editable: true, type: "" },
                   { title: ("_detail_pk"), field: "THR_REC_REQUEST_DETAIL_PK", editable: true, type: "" },
                   { title: ("total_apply"), field: "TOTAL_APPLY", editable: true, type: "" },
                   { title: ("total_passed"), field: "TOTAL_PASS", editable: true, type: ""},
                    { title: ("total_fee"), field: "TOTAL_FEE", editable: true, type: "" },
                ];

                this.allowanceList.forEach((x, idx) => {
                        if (x.NUM1 === '1') {
                            this.header1.push({ title: x.NAME, field: "COST" + (x.CODE.replace("C", "")), type: "", editable: false, format: "###,###,###.##" });
                        }
                    });
               
            },


            async onSearch() {
               
                let pa = [this.selectedOrg, this.selectedSearchApp, this.selectedPeriodFrom,this.selectedPeriodTo,
                            this.selectedSubmitFrom,this.selectedSubmitTo,this.selectedRecruitStatus];            
                
                this.dsoManage.para = pa;    
               
                this.$refs.idGrid.onSearch(this.dsoManage);
            },

            async onSave() {
                let pa = [this.selectedOrg, this.selectedSearchApp, this.selectedPeriodFrom,this.selectedPeriodTo,
                            this.selectedSubmitFrom,this.selectedSubmitTo,this.selectedRecruitStatus];
                this.dsoManage.para = pa;
                
                await this.$refs.idGrid.onSave(this.dsoManage,false);
            },

           

             openOrgList(){
                    this.$refs.orgDialog.dialogIsShow = true;
                },

             callbackOrg(data) {
                if(data) {
                    this.selectedOrg = data.PK;
                }
            },




        }


    }
</script>
