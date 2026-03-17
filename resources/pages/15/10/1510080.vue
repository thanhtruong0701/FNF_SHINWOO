<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <!-- <v-row>    
            <v-col>    
                <v-card>    
                    <v-row class="px-6 py-1" >
                        <v-col cols="12" lg="6" class="py-1 px-1">
                                <span>record</span>
                        </v-col>

                        <v-col cols="12" lg="6" class="py-1 px-1">
                            <v-row no-gutters>
                                <v-spacer></v-spacer>
                                <BaseButton btn_type="default" icon_type="reset" :btn_text="$t('reset')"            @onclick="actionProcess='RESET'; onProcessConfirm('RESET')" v-bind:disabled.sync="isProcessing" /> 
                            </v-row>
                        </v-col>
                    </v-row>
                </v-card> 
            </v-col> 
        </v-row>   -->

        <BaseGridView ref='idGrid' :headertype="1"
            :editable="true" :height="limitHeight"
            :header="header1" ></BaseGridView>
     
  </v-container>
</template>

<script>
 

  export default {
    layout: 'default',
    middleware: 'user',

    components: {
      
    },

    data: () => ({
      lstOrg:[],
      header1: [],
    }),

    computed:  {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 200 },

      
    },

    created() { 
         this.prepareCommonData();

     },

    methods: {

      async prepareCommonData() {
        this.lstOrg = await this._getOrgByUser(this.user.PK);
        await this.createHeader();
      },


    async createHeader() {
        this.header1 = [
         
                    { title: ("tco_org_pk"), field: "ORG_NM", editable: true, type: "",  fixed: true },
                    { title: ("thr_wg_nm"), field: "WORKGROUP_NM", editable: true, type: "",  fixed: true },
                    { title: ("emp_id"), field: "EMP_ID", editable: false, type: "" , fixed: true},
                    { title: ("old_code"), field: "OLD_ID", editable: false, type: "" , fixed: true},
                    { title: ("full_name"), field: "FULL_NAME", editable: true, type: "", fixed: true },
                    { title: ("id_num"), field: "ID_NUM", editable: true, type: "", fixed: true },
                    { title: ("join_dt"), field: "JOIN_DT", editable: false, type: "date", format: this.curLang.DATE_FORMAT  },
                    { title: ("birth_dt"), field: "BIRTH_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("place_birth"), field: "PLACE_BIRTH", editable: true, type: "" },
                    { title: ("telephone"), field: "TEL", editable: true, type: "" },
                    { title: ("permanent_addr"), field: "PERMANENT_ADDR", editable: true, type: "" },
                    { title: ("present_addr"), field: "PRESENT_ADDR", editable: true, type: ""  },
                    { title: ("sex"), field: "SEX", editable: true, type: ""},
                    { title: ("person_id"), field: "PERSON_ID", editable: true, type: ""  },
                    { title: ("issue_dt"), field: "ISSUE_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("place_per_id"), field: "PLACE_PER_ID", editable: true, type: "" },
                    { title: ("married_yn"), field: "MARRIED_YN", editable: true, type: "boolean" },
                    { title: ("nation"), field: "NATION", editable: true, type: "" },
                    { title: ("ethnic_type"), field: "ETHNIC_TYPE", editable: true, type: "" },
                    { title: ("relig_type"), field: "RELIG_TYPE", editable: true, type: "" },
                    { title: ("edu_type"), field: "EDU_TYPE", editable: true, type: "" },
                    { title: ("job_type"), field: "JOB_TYPE", editable: true, type: ""},
                    { title: ("pos_type"), field: "POS_TYPE", editable: true, type: ""  },
                    { title: ("prob_type"), field: "PROB_TYPE", editable: false, type: ""  },
                    { title: ("begin_probation"), field: "BEGIN_PROBATION", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("end_probation"), field: "END_PROBATION", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("contract_type"), field: "CONTRACT_TYPE", editable: false, type: ""  },
                    { title: ("contract_no"), field: "CONTRACT_NO", editable: false, type: "" },
                    { title: ("begin_contract"), field: "BEGIN_CONTRACT", editable: false, type: "date", format: this.curLang.DATE_FORMAT  },
                    { title: ("end_contract"), field: "END_CONTRACT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("social_yn"), field: "SOCIAL_YN", editable: true, type: "boolean" },
                    { title: ("social_no"), field: "SOCIAL_NO", editable: true, type: ""  },
                    { title: ("social_dt"), field: "SOCIAL_DT", editable: true, type: "month", alignment: "right"   },
                    { title: ("social_place"), field: "SOCIAL_PLACE", editable: true, type: "" },
                    { title: ("health_yn"), field: "HEALTH_YN", editable: true, type: "boolean" },
                    { title: ("health_no"), field: "HEALTH_NO", editable: true, type: "" },
                    { title: ("health_dt"), field: "HEALTH_DT", editable: true, type: "month", alignment: "right" },
                    { title: ("health_place"), field: "HEALTH_PLACE", editable: true, type: "" },
                    { title: ("unemp_yn"), field: "UNEMP_YN", editable: true, type: "boolean" },
                    { title: ("unemp_dt"), field: "UNEMP_DT", editable: true, type: "month", alignment: "right" },
                    { title: ("employee_type"), field: "EMPLOYEE_TYPE", editable: true, type: "" },
                    { title: ("salary_yn"), type: "boolean", field: "SALARY_YN", editable: "true" },
                    { title: ("ot_yn"), type: "boolean", field: "OT_YN", editable: "true" },
                    { title: ("pro_sal"), type: "", field: "PRO_SAL", editable: "false", format: "###,###,###.##" },
                    { title: ("basic_sal"), type: "", field: "BASIC_SAL", editable: "false", format: "###,###,###.##" },

                    { title: ("pay_type"), field: "PAY_TYPE", editable: true, type: ""  },
                    { title: ("bank_type"), field: "BANK_TYPE", editable: true, type: "" },
                    { title: ("bank_branch"), field: "BANK_BRANCH", editable: true, type: "" },
                    { title: ("account"), field: "ACCOUNT", editable: true, type: "" },
                    { title: ("status"), field: "STATUS", editable: false, type: "" },
                    { title: ("left_dt"), field: "LEFT_DT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("resign_type"), field: "RESIGN_TYPE", editable: false, type: "" },
                    
                    { title: ("cost_group"), field: "COST_GROUP", editable: true, type: "" },
                    { title: ("cost_kind"), field: "COST_KIND", editable: true, type: "" },
                    { title: ("cost_center"), field: "PL_NM", editable: true, type: "" },
                    { title: ("pass_port_no"), field: "PASS_PORT_NO", editable: true, type: "" },
                    { title: ("pass_port_dt"), field: "PASS_PORT_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("remark"), field: "REMARK", editable: true, type: "" },
                    { title: ("union_yn"), field: "UNION_YN", editable: true, type: "boolean" },
                    { title: ("pit_tax_no"), field: "PIT_TAX_NO", editable: true, type: "" },
                    { title: ("byhand_yn"), field: "ID_BYHAND_YN", editable: true, type: "boolean" },
                    { title: ("tac_abpl_pk"), field: "TAC_ABPL_PK", editable: true, type: "", visible: false },
                    { title: ("house_yn"), field: "HOUSE_YN", editable: true, type: "boolean" },
                    { title: ("meal_yn"), field: "MEAL_YN", editable: true, type: "boolean" },
                    { title: ("major"), field: "MAJOR", editable: false, type: ""   },
                    { title: ("emergency_nm"), field: "EMERGENCY_NM", editable: false, type: "" },
                    { title: ("emergency_phone"), field: "EMERGENCY_PHONE", editable: false, type: "" },
                     { title: ("salary_type"), field: "SALARY_TYPE", editable: true, type: ""  },
                    { title: ("job_description"), field: "JOB_DESCRIPTION", editable: false, type: "" },
                    { title: ("charitable_yn"), field: "CHARITABLE_YN", editable: true, type: "boolean"  },
                    { title: ("section_type"), field: "SECTION_TYPE", editable: true, type: "" },
                    { title: ("introduction_nm"), field: "INTRODUCTION_NM", editable: true, type: "" },
                    { title: ("introduction_pk"), field: "INTRODUCTION_PK", editable: true, type: "" },        
                  
        ];
        await this.dataGrid();
      },

    async dataGrid() {
        let dso =  {type: 'grid', selpro: 'HR_1510080_SEL_EMP_CHECK'};
        await this.$refs.idGrid.onSearch(dso);
      },


    // async onProcessConfirm(action){

    //     this.actionProcess = action;
    //     if(this.actionProcess === 'RESET')
    //     {
    //       this.onReset();
    //     }
    //   },

    //   onReset(){

    //   }


    }
  }
</script>
