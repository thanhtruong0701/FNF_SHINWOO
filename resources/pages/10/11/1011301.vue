<template>
  <v-container fluid class="px-0 pt-0 font-weight-bold">
    <v-row>
      <v-col cols="12" lg="12" class="px-1 ">
          <v-col cols="12">
            <v-radio-group v-model="selectedReport"> 
              <v-row no-gutters>
                <v-col cols="2" class="px-1 ">
                  <v-radio value="01" color="success">
                    <template v-slot:label>
                      <div>
                          <strong @click="openGridDialog('Relation')" style="color: #00BFFF;" ><u><b>Relative</b></u></strong>
                      </div>
                    </template>
                  </v-radio>
                </v-col>
                <v-col cols="3" class="px-1">
                  <v-radio value="02" color="success">
                      <template v-slot:label >
                        <div>
                            <strong @click="openGridDialog('Infor')" style="color: #00BFFF;"><u><b>Bank Infor</b></u></strong>
                            <strong style="color: #00BFFF;"><b>&</b></strong>
                            <strong @click="openGridDialog('Branch')" style="color: #00BFFF;"><u><b> Branch</b></u></strong>
                        </div>
                      </template>
                    </v-radio>
                </v-col>
                <v-col cols="3" class="px-1">
                  <v-radio value="03" color="success">
                      <template v-slot:label>
                        <div>
                            <strong @click="openGridDialog('Social')"  style="color: #00BFFF;"><u><b>Social</b></u></strong>
                            <strong style="color: #00BFFF;"><b>&</b></strong>
                            <strong @click="openGridDialog('Health')"  style="color: #00BFFF;"><u><b> Health</b></u></strong>
                        </div>
                      </template>
                    </v-radio>
                </v-col>
                <v-col cols="4" class="px-1 ">
                  <v-row no-gutters>
                    <v-col cols="6">
                      <v-radio value="04" label="Union" color="success"></v-radio>
                    </v-col>
                     <v-col cols="6">
                      <v-radio value="05" color="success" label="Pit"></v-radio>
                    </v-col>
                  </v-row>
                  
                </v-col>
              </v-row>
              
              <v-row no-gutters>
                <!-- <v-col cols="2" class="px-1" >
                    <v-radio value="06" label="Bank Issue" color="success"></v-radio>
                </v-col> -->
                <v-col cols="2" class="px-1 ">
                  <v-radio value="07" color="success" label="Annual by Date"></v-radio>
                  <!-- <v-radio value="08" label="Annual by Month" color="success"></v-radio> -->
                </v-col>
                <v-col cols="2"  class="px-1 ">
                  <v-radio value="08" color="success" label="Children List"></v-radio>
                </v-col>
                <v-col cols="1"></v-col>
                <v-col cols="3"  class="px-1">
                    <v-row no-gutters>
                      <v-col cols="10">
                        <v-radio value="09" color="success" >
                          <template v-slot:label>
                            <div>
                                <strong @click="openGridDialog('Resigned')" style="color: #00BFFF;"><u><b>Resigned</b></u></strong>
                            </div>
                          </template>
                        </v-radio>
                      </v-col>
                    </v-row>
                  
                </v-col>
                <v-col cols="3" class="px-1">
                        <v-radio value="10" color="success" label="Maternity"></v-radio>
                </v-col>
              </v-row>
              <v-row no-gutters class="py-2"> 
                <v-col cols="12" justify="center" align="center"  v-show="selectedReport=='01'">
                  <HRImportPanel ref="importDataRelation" :width="2000" :height="700"
                      import-pro="HR_PRO_1011301_IMPORT_RELATIVE" :import-para="['INDEX', 'EMP_ID','FULL_NAME','NM_RELATION','RELATION_CODE','BIRTH_DT', 'SEX','PERSON_ID','TAX_NO_RELATIVE','START_DT','END_DT','CHILD_START_DT','CHILD_END_DT','REMARK']"
                      validate-pro="HR_PRO_1011301_IMPORT_VALIDATE_RELATIVE" :validate-para="['INDEX', 'EMP_ID','FULL_NAME','NM_RELATION','RELATION_CODE','BIRTH_DT', 'SEX','PERSON_ID','TAX_NO_RELATIVE','START_DT','END_DT','CHILD_START_DT','CHILD_END_DT','REMARK']"
                      :duplicate-para="['PERSON_ID','TAX_NO_RELATIVE']" :duplicate-para-per-column="true" allow-null
                      field-row="3" start-row="4" sequence-yn="Y"
                      template="report/10/11/tmp_1011301_import_relation.xlsx"
                      :prepareCommonData="prepareCommonDataImportRealation"
                      @callback="callbackImport" @importing="isProcessing = true" @imported="isProcessing = false"
                  ></HRImportPanel>
                </v-col>

                <v-col cols="12" justify="center" align="center" v-show="selectedReport=='02'">
                  <HRImportPanel ref="importDataBank_Branch" :width="2000" :height="700"
                      import-pro="HR_PRO_1011301_IMPORT_BANK_BRANCH" :import-para="['INDEX', 'EMP_ID','FULL_NAME','BANK_TYPE','ACCOUNT','BANK_BRANCH']"
                      validate-pro="HR_PRO_1011301_IMPORT_VALIDATE_BANKINFOR_BRANCH" :validate-para="['INDEX', 'EMP_ID','FULL_NAME','BANK_TYPE','ACCOUNT','BANK_BRANCH']"
                      :duplicate-para="['EMP_ID','ACCOUNT']" :duplicate-para-per-column="true"
                      field-row="3" start-row="4" sequence-yn="Y"
                      template="report/10/11/tmp_1011301_import_bankinfor_branch.xlsx"
                      :prepareCommonData="prepareCommonDataImportBank_Branch"
                      @callback="callbackImport" @importing="isProcessing = true" @imported="isProcessing = false"
                  ></HRImportPanel>
                </v-col>

                <v-col cols="12" justify="center" align="center" v-show="selectedReport=='03'">
                  <HRImportPanel ref="importDataSocial_Health" :width="2000" :height="700"
                      import-pro="HR_PRO_1011301_IMPORT_SOCIAL_HEALTH" :import-para="['INDEX', 'EMP_ID','FULL_NAME','SOCIAL_NO','SOCIAL_PLACE','HEALTH_N0','HEALTH_PLACE','INSURANCE_YN','INSURANCE_NO','UNEMP_YN','UNION_YN','MONTH']"
                      validate-pro="HR_PRO_1011301_IMPORT_VALIDATE_SOCIAL_HEALTH" :validate-para="['INDEX', 'EMP_ID','FULL_NAME','SOCIAL_NO','SOCIAL_PLACE','HEALTH_N0','HEALTH_PLACE','INSURANCE_YN','INSURANCE_NO','UNEMP_YN','UNION_YN','MONTH']"
                      :duplicate-para="['EMP_ID','SOCIAL_NO','HEALTH_N0','INSURANCE_NO']" :duplicate-para-per-column="true"
                      field-row="3" start-row="4" sequence-yn="Y" allow-null
                      template="report/10/11/tmp_1011301_import_social_health.xlsx"
                      :prepareCommonData="prepareCommonDataImportSocial_Health"
                      @callback="callbackImport" @importing="isProcessing = true" @imported="isProcessing = false"
                  ></HRImportPanel>
                </v-col>


                <v-col cols="12" justify="center" align="center" v-show="selectedReport=='04'">
                  <HRImportPanel ref="importDataUnion" :width="2000" :height="700"
                      import-pro="HR_PRO_1011301_IMPORT_UNION" :import-para="['INDEX', 'EMP_ID','FULL_NAME','UNION_YN','UNION_DATE']"
                      validate-pro="HR_PRO_1011301_IMPORT_VALIDATE_UNION" :validate-para="['INDEX', 'EMP_ID','FULL_NAME','UNION_YN','UNION_DATE']"
                      :duplicate-para="['EMP_ID']" :duplicate-para-per-column="true"
                      field-row="3" start-row="4" sequence-yn="Y"
                      template="report/10/11/tmp_1011301_import_union.xlsx"
                      :prepareCommonData="prepareCommonDataImportUnion"
                      @callback="callbackImport" @importing="isProcessing = true" @imported="isProcessing = false"
                  ></HRImportPanel>
                </v-col>

                <v-col cols="12" justify="center" align="center" v-show="selectedReport=='05'">
                  <HRImportPanel ref="importDataPIT" :width="2000" :height="700"
                      import-pro="HR_PRO_1011301_IMPORT_PIT" :import-para="['INDEX', 'EMP_ID','FULL_NAME','PIT_NO']"
                      validate-pro="HR_PRO_1011301_IMPORT_VALIDATE_PIT" :validate-para="['INDEX', 'EMP_ID','FULL_NAME','PIT_NO']"
                      :duplicate-para="['EMP_ID','PIT_NO']" :duplicate-para-per-column="true"
                      field-row="3" start-row="4" sequence-yn="Y"
                      template="report/10/11/tmp_1011301_import_pit.xlsx"
                      :prepareCommonData="prepareCommonDataImportPIT"
                      @callback="callbackImport" @importing="isProcessing = true" @imported="isProcessing = false"
                  ></HRImportPanel>
                </v-col>

                <v-col cols="12" justify="center" align="center" v-show="selectedReport=='07'">
                  <HRImportPanel ref="importDataAnnual" :width="2000" :height="700"
                      import-pro="HR_PRO_1011301_IMPORT_ANNUAL" :import-para="['INDEX', 'EMP_ID','FULL_NAME','ABSENCE_DT','ABSENCE_TIME']"
                      validate-pro="HR_PRO_1011301_IMPORT_VALIDATE_ANNUAL" :validate-para="['INDEX', 'EMP_ID','FULL_NAME','ABSENCE_DT','ABSENCE_TIME']"
                      :duplicate-para="['EMP_ID','ABSENCE_DT','ABSENCE_TIME']"
                      field-row="3" start-row="4" sequence-yn="Y"
                      template="report/10/11/tmp_1011301_import_annual_by_dt.xlsx"
                      :prepareCommonData="prepareCommonDataImportAnnual"
                      @callback="callbackImport" @importing="isProcessing = true" @imported="isProcessing = false"
                  ></HRImportPanel>
                </v-col>

                <v-col cols="12" justify="center" align="center" v-show="selectedReport=='08'">
                  <HRImportPanel ref="importDataChildren" :width="2000" :height="700"
                      import-pro="HR_PRO_1011301_IMPORT_CHILDREN" :import-para="['INDEX', 'EMP_ID','FULL_NAME','CHILD_NAME','BIRTH_DT', 'SEX','PERSON_ID','TAX_NO_RELATIVE','START_DT','END_DT']"
                      validate-pro="HR_PRO_1011301_IMPORT_VALIDATE_CHILDREN" :validate-para="['INDEX', 'EMP_ID','FULL_NAME','CHILD_NAME','BIRTH_DT', 'SEX','PERSON_ID','TAX_NO_RELATIVE','START_DT','END_DT']"
                      :duplicate-para="['PERSON_ID','TAX_NO_RELATIVE']" :duplicate-para-per-column="true"
                      field-row="3" start-row="4" sequence-yn="Y"
                      template="report/10/11/tmp_1011301_import_children.xlsx"
                      :prepareCommonData="prepareCommonDataImportChildren"
                      @callback="callbackImport" @importing="isProcessing = true" @imported="isProcessing = false"
                  ></HRImportPanel>
                </v-col>

                <v-col cols="12" justify="center" align="center" v-show="selectedReport=='09'">
                  <HRImportPanel ref="importDataResign" :width="2000" :height="700"
                      import-pro="HR_PRO_1011301_IMPORT_RESIGN" :import-para="['INDEX', 'EMP_ID','FULL_NAME','LEFT_DT','RESIGN_TYPE']"
                      validate-pro="HR_PRO_1011301_IMPORT_VALIDATE_RESIGN" :validate-para="['INDEX', 'EMP_ID','FULL_NAME','LEFT_DT','RESIGN_TYPE']"
                      :duplicate-para="['EMP_ID']" :duplicate-para-per-column="true"
                      field-row="3" start-row="4" sequence-yn="Y"
                      template="report/10/11/tmp_1011301_import_resign.xlsx"
                      :prepareCommonData="prepareCommonDataImportResign"
                      @callback="callbackImport" @importing="isProcessing = true" @imported="isProcessing = false"
                  ></HRImportPanel>
                </v-col>

                <v-col cols="12" justify="center" align="center" v-show="selectedReport=='10'">
                  <HRImportPanel ref="importDataMaternity" :width="2000" :height="700"
                      import-pro="HR_PRO_1011301_IMPORT_MATERNITY" :import-para="['INDEX', 'EMP_ID','FULL_NAME','START_DT','END_DT']"
                      validate-pro="HR_PRO_1011301_IMPORT_VALIDATE_MATERNITY" :validate-para="['INDEX', 'EMP_ID','FULL_NAME','START_DT','END_DT']"
                      :duplicate-para="['EMP_ID']" :duplicate-para-per-column="true"
                      field-row="3" start-row="4" sequence-yn="Y"
                      template="report/10/11/tmp_1011301_import_maternity.xlsx"
                      :prepareCommonData="prepareCommonDataImportMaternity"
                      @callback="callbackImport" @importing="isProcessing = true" @imported="isProcessing = false"
                  ></HRImportPanel>
                </v-col>
    </v-row>
            </v-radio-group>
          </v-col>
        </v-col>
    </v-row>
    <common-code-dialog ref="commoncode"   :multiSelectMode="false" :parentcode="parentCode"></common-code-dialog>
  </v-container>
</template>


<script>
import commonDialog from '@/components/dialog/CommonCodeDialog';
import HRImportPanel from '@/components/part/10/controls/hr_import_panel.vue';
import moment from "moment";
    
export default {
	layout: 'default',
	middleware: 'user',
	components: {
		'common-code-dialog' : commonDialog,
		HRImportPanel
	},

	data: () => ({
		selectedCompany: null,
		selectedReport:'',
		isDisabled: true,
		commonCodeDialog:false,
		parentCode:'',
	}),

	computed: {
		user: function () {
				return this.$store.getters["auth/user"];
		},
		limitHeight() { return this.windowHeight - 300 },
	},

	mounted() {
		this.selectedReport = "01";
	},

	watch: {
		selectedReport(val){
			this.prepareCommonData();
		},
	},

	methods: 
  {
    
		async prepareCommonData() {
			this.$refs.importDataRelation.panelIsShow = this.selectedReport == "01" ?  true : false;
			this.$refs.importDataBank_Branch.panelIsShow =  this.selectedReport == "02" ?  true : false;;
			this.$refs.importDataSocial_Health.panelIsShow =  this.selectedReport == "03" ?  true : false;;
			this.$refs.importDataUnion.panelIsShow =  this.selectedReport == "04" ?  true : false;;
			this.$refs.importDataPIT.panelIsShow =  this.selectedReport == "05" ?  true : false;;
			this.$refs.importDataAnnual.panelIsShow =  this.selectedReport == "07" ?  true : false;;
			this.$refs.importDataChildren.panelIsShow =  this.selectedReport == "08" ?  true : false;;
			this.$refs.importDataResign.panelIsShow =  this.selectedReport == "09" ?  true : false;;
			this.$refs.importDataMaternity.panelIsShow =  this.selectedReport == "10" ?  true : false;;
		},
        
		openGridDialog(value){
			this.filterCommon = null;

			if (value === 'Relation') {
				this.parentCode = 'HR0024';
			}

			if (value === 'Infor') {
				this.parentCode = 'HR0020';
			}

			if (value === 'Branch') {
				this.parentCode = 'HR0116';
			}

			if (value === 'Social') {
				this.parentCode = 'HR0013';
			}

			if (value === 'Health') {
				this.parentCode = 'HR0012';
			}

			if (value === 'Resigned') {
				this.parentCode = 'HR0004';
			}

			this.$refs.commoncode.dialogIsShow = true;
		},

		prepareCommonDataImportRealation() {
			let  _headerrelation = [
				{ title: ("emp_id"),  field: "EMP_ID",  type: "", fixed: true},
				{ title: ("full_name"),  field: "FULL_NAME",  type: "", width: 200, fixed: true},
				{ title: ("name_relation"),  field: "NM_RELATION",  type: "" , width: 200},
				{ title: ("relation"),  field: "RELATION_CODE",  type: "list"},
				{ title: ("birth_dt"),  field: "BIRTH_DT",  type: "date" , width: 100},
				{ title: ("gender"),  field: "SEX",  type: "" , width: 100},
				{ title: ("person_id"),  field: "PERSON_ID",  type: ""  },
				{ title: ("dependent_tax_code"),  field: "TAX_NO_RELATIVE",  type: ""  },
				{ title: ("depend_start_dt"),  field: "START_DT",  type: "date" , width: 100},
				{ title: ("depend_end_dt"),  field: "END_DT",  type: "date" , width: 100},
				{ title: ("children_start_dt"),  field: "CHILD_START_DT",  type: "date" , width: 100},
				{ title: ("children_end_dt"),  field: "CHILD_END_DT",  type: "date" , width: 100},
				{ title: ("remark"),  field: "REMARK",  type: ""},
				{ title: ("crt_by"),  field: "CRT_BY",  type: ""},
				{ title: ("crt_dt"),  field: "CRT_DT",  type: ""},
			];

			return {header: _headerrelation};
		},

		prepareCommonDataImportBank_Branch() {
			let  _headerbank_branch = [
				{ title: ("emp_id") , field:"EMP_ID"           , editable: true  , type: ""},
				{ title: ("full_name") , field:"FULL_NAME"        , editable: true  , type: "", width: 200},
				{ title: ("bank_type") , field:"BANK_TYPE"          , editable: true  , type: "list"},
				{ title: ("bank_branch") , field:"BANK_BRANCH"          , editable: true  , type: "list"},
				{ title: ("account") , field:"ACCOUNT"          , editable: true  , type: "number"},
				{ title: ("crt_by"),  field: "CRT_BY",  type: ""},
				{ title: ("crt_dt"),  field: "CRT_DT",  type: ""},
			];
								
			return {header: _headerbank_branch};
		},

		prepareCommonDataImportSocial_Health(){
			let  _headersocial_health = [
				{ title: ("emp_id"),  field: "EMP_ID",  type: ""},
				{ title: ("full_name"),  field: "FULL_NAME",  type: "", width: 200},
				{ title: ("social_no"        ) , field:"SOCIAL_NO"          , editable: true  , type: ""},
				{ title: ("social_place"        ) , field:"SOCIAL_PLACE"          , editable: true , type: "list"},
				{ title: ("health_no"        ) , field:"HEALTH_N0"          , editable: true  , type: ""},
				{ title: ("health_place"        ) , field:"HEALTH_PLACE"          , editable: true  , type: "list"},
				{ title: ("insurance_yn"        ) , field:"INSURANCE_YN"          , editable: true  , type: "boolean"},
				{ title: ("insurance_yn"        ) , field:"INSURANCE_NO"          , editable: true  , type: ""},
				{ title: ("unemp_yn"        ) , field:"UNEMP_YN"          , editable: true  , type: "boolean"},
				{ title: ("union_yn"        ) , field:"UNION_YN"          , editable: true  , type: "boolean"},
				{ title: ("month"        ) , field:"MONTH"          , editable: true  , type: ""},
				{ title: ("crt_by"),  field: "CRT_BY",  type: ""},
				{ title: ("crt_dt"),  field: "CRT_DT",  type: ""},
			];
				
			return {header: _headersocial_health};
		},

		prepareCommonDataImportUnion(){
			let  _headerunion = [
				{ title: ("emp_id"),  field: "EMP_ID",  type: ""},
				{ title: ("full_name"),  field: "FULL_NAME",  type: "", width: 200},
				{ title: ("union_yn"        ) , field:"UNION_YN"          , editable: true  , type: "boolean"},
				{ title: ("union_dt"        ) , field:"UNION_DATE"          , editable: false  , type: "date"},
				{ title: ("crt_by"),  field: "CRT_BY",  type: ""},
				{ title: ("crt_dt"),  field: "CRT_DT",  type: ""},
			]
					
			return  {header: _headerunion };
		},

		prepareCommonDataImportPIT(){
			let  _headerPIT = [
				{ title: ("emp_id"),  field: "EMP_ID",  type: ""},
				{ title: ("full_name"),  field: "FULL_NAME",  type: "", width: 200},
				{ title: ("pit_no"        ) , field:"PIT_NO"          , editable: true  , type: ""},
				{ title: ("crt_by"),  field: "CRT_BY",  type: ""},
				{ title: ("crt_dt"),  field: "CRT_DT",  type: ""},
			]
			return {header: _headerPIT};
		},

		prepareCommonDataImportAnnual(){
			let  _headerAnnual = [
				{ title: ("emp_id"),  field: "EMP_ID",  type: ""},
				{ title: ("full_name"),  field: "FULL_NAME",  type: "", width: 200},
				{ title: ("absence_date"        ) , field:"ABSENCE_DT"          , editable: false  , type: "date"},
				{ title: ("absence_hours"        ) , field:"ABSENCE_TIME"          , editable: false  , type: ""},
				{ title: ("crt_by"),  field: "CRT_BY",  type: ""},
				{ title: ("crt_dt"),  field: "CRT_DT",  type: ""},
			]

			return {header: _headerAnnual};
		},


		prepareCommonDataImportChildren(){
			let  _headerChildren = [
				{ title: ("emp_id"),  field: "EMP_ID",  type: ""},
				{ title: ("full_name"),  field: "FULL_NAME",  type: "", width: 200},
				{ title: ("child_name"        ) , field:"CHILD_NAME"          , editable: true  , type: ""},
				{ title: ("birth_dt_child"        ) , field:"BIRTH_DT"          , editable: true  , type: "date" },
				{ title: ("gender"),  field: "SEX",  type: ""  },
				{ title: ("person_id"),  field: "PERSON_ID",  type: ""  },
				{ title: ("dependent_tax_code"),  field: "TAX_NO_RELATIVE",  type: ""  },
				{ title: ("start_date"        ) , field:"START_DT"          , editable: true  , type: "date" },
				{ title: ("end_date"        ) , field:"END_DT"          , editable: true  , type: "date" },
				{ title: ("crt_by"),  field: "CRT_BY",  type: ""},
				{ title: ("crt_dt"),  field: "CRT_DT",  type: ""},
			]
					
			return  {header: _headerChildren};
		},

		prepareCommonDataImportResign(){
			let  _headerResign = [
				{ title: ("emp_id"),  field: "EMP_ID",  type: ""},
				{ title: ("full_name"),  field: "FULL_NAME",  type: "", width: 200},
				{ title: ("left_date"        ) , field:"LEFT_DT"          , editable: true  , type: "date" },
				{ title: ("resign_type"        ) , field:"RESIGN_TYPE"          , editable: true  , type: "list" },
				{ title: ("crt_by"),  field: "CRT_BY",  type: ""},
				{ title: ("crt_dt"),  field: "CRT_DT",  type: ""},
			]
				
			return {header: _headerResign};
		},

		prepareCommonDataImportMaternity(){
			let  _headerMaternity = [
				{ title: ("emp_id"),  field: "EMP_ID",  type: ""},
				{ title: ("full_name"),  field: "FULL_NAME",  type: "", width: 200},
				{ title: ("start_dt"        ) , field:"START_DT"          , editable: true  , type: "date" },
				{ title: ("end_dt"        ) , field:"END_DT"          , editable: true  , type: "date" },
				{ title: ("crt_by"),  field: "CRT_BY",  type: ""},
				{ title: ("crt_dt"),  field: "CRT_DT",  type: ""},
			]
					
			return {header: _headerMaternity};
		},

		callbackImport(data){

		},

  }

}

   

   
    

</script>
