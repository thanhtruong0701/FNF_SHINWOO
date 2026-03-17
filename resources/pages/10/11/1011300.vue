<template>
  <v-container fluid class="px-0 pt-0 font-weight-bold">

    <v-row align="center" no-gutters>
        <v-col cols="12" lg="10" class="px-1 py-1">
          <v-col cols="12">
            <v-radio-group v-model="selectedReport"> 
              <v-row no-gutters>
                <v-col cols="2" class="px-1 py-1">
                  <v-radio value="01" color="success">
                    <template v-slot:label>
                      <div>
                          <strong @click="openGridDialog('Relation')" color="success">Relation</strong>
                      </div>
                    </template>
                  </v-radio>
                </v-col>
                <v-col cols="3" class="px-1 py-1">
                  <v-radio value="02" color="success">
                      <template v-slot:label >
                        <div>
                            <strong @click="openGridDialog('Infor')" color="success">Bank Infor</strong>
                        {{' & '}}
                            <strong  @click="openGridDialog('Branch')" color="success">Branch</strong>
                        </div>
                      </template>
                    </v-radio>
                </v-col>
                <v-col cols="3" class="px-1 py-1">
                  <v-radio value="03" color="success">
                      <template v-slot:label>
                        <div>
                            <strong @click="openGridDialog('Social')" color="success">Social</strong>
                            {{' & '}}
                            <strong @click="openGridDialog('Health')" color="success">Health</strong>
                        </div>
                      </template>
                    </v-radio>
                </v-col>
                <v-col cols="4" class="px-1 py-1">
                  <v-row no-gutters>
                    <v-col cols="6">
                      <v-radio value="04" label="Union" color="success"></v-radio>
                    </v-col>
                     <v-col cols="6">
                      <v-radio value="06" color="success" label="Pit"></v-radio>
                    </v-col>
                  </v-row>
                  
                </v-col>
              </v-row>
              
              <v-row no-gutters>
                <v-col cols="2" class="px-1 py-1">
                    <v-radio value="05" label="Bank Issue" color="success"></v-radio>
                </v-col>
                <v-col cols="3" class="px-1 py-1">
                  <v-radio value="10" color="success" label="Annual by Date"></v-radio>
                  <!-- <v-radio value="08" label="Annual by Month" color="success"></v-radio> -->
                </v-col>
                <v-col cols="3"  class="px-1 py-1">
                  <v-radio value="07" color="success" label="Children List"></v-radio>
                </v-col>
                <v-col cols="4"  class="px-1 py-1">
                    <v-row no-gutters>
                      <v-col cols="6">
                        <v-radio value="09" color="success" >
                          <template v-slot:label>
                            <div>
                                <strong @click="openGridDialog('Resigned')" color="success">Resigned</strong>
                            </div>
                          </template>
                        </v-radio>
                      </v-col>
                      <v-col cols="6">
                        <v-radio value="08" color="success" label="Maternity"></v-radio>
                      </v-col>
                    </v-row>
                  
                </v-col>
              </v-row>
              
            </v-radio-group>
          </v-col>
        </v-col>
        <v-col cols="12" lg="2" class="px-1 py-1">
          <v-row no-gutters>
             <v-spacer></v-spacer>
              <BaseButton btn_type="default" icon_type="excel" :btn_text="$t('excel')"  @onclick="onReport"/>
              <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')" @onclick="onSave"/>
          </v-row>
        </v-col>
    </v-row>
    <v-row no-gutters>
      <v-col cols="12" lg="3" class="px-1 py-1">
        <BaseDatePicker :outlined="true" :label="$t('year')" v-model="selectedYear" default year></BaseDatePicker>
      </v-col>
      <v-col cols="12" lg="4" class="px-1 py-1">
        <BaseInput :outlined="true" dense hide-details readonly :clearable="true" :label="$t('excel_file')"
                                   v-model="fileName" @click="selectFile"></BaseInput>
        <input type="file"  v-show="false" ref="file" @change="selectedFile" />
      </v-col>
      <v-col cols="12" lg="1" class="px-1 py-1">
        <BaseButton btn_type="default" medium icon_type="process" :btn_text="$t('process')" @onclick="onProcess"  v-bind:disabled.sync="isDisabled"/>
      </v-col>
    </v-row>
    <v-row align="center" class="px-2 py-2" no-gutters v-if="selectedReport=='01'">
      <BaseGridView ref='idGrid' :headertype="1"
        :editable="true" :multiselect='true'
        :height="limitHeight - 45 "
        :header="header1"
      ></BaseGridView>
    </v-row>
    <v-row align="center" class="px-2 py-2" no-gutters v-if="selectedReport=='02'">
      <BaseGridView ref='idGrid2' :headertype="1"
        :editable="true" :multiselect='true'
        :height="limitHeight - 45 "
        :header="headerBank"
      ></BaseGridView>
    </v-row>
    <v-row align="center" class="px-2 py-2" no-gutters v-if="selectedReport=='03'">
      <BaseGridView ref='idGrid3' :headertype="1"
        :editable="true" :multiselect='true'
        :height="limitHeight - 45 "
        :header="headerSocial"
      ></BaseGridView>
    </v-row>
    <v-row align="center" class="px-2 py-2" no-gutters  v-if="selectedReport=='04'">
      <BaseGridView ref='idGrid4' :headertype="1"
        :editable="true" :multiselect='true'
        :height="limitHeight - 45 "
        :header="headerUnion"
      ></BaseGridView>
    </v-row>
    <v-row align="center" class="px-2 py-2" no-gutters v-if="selectedReport=='05'">
      <BaseGridView ref='idGrid5' :headertype="1"
        :editable="true" :multiselect='true'
        :height="limitHeight - 45 "
        :header="headerBankIssue"
      ></BaseGridView>
    </v-row>
    <v-row align="center" class="px-2 py-2" no-gutters v-show="false" v-if="selectedReport=='06'">
      <BaseGridView ref='idGridHile' :headertype="1"
        :editable="true" :multiselect='true'
        :height="limitHeight - 45 "
        :header="headerPitHile"
      ></BaseGridView>
    </v-row>
     <v-row align="center" class="px-2 py-2" no-gutters  v-if="selectedReport=='06'">
      <BaseGridView ref='idGrid6' :headertype="1"
        :editable="true" :multiselect='true'
        :height="limitHeight - 45 "
        :header="headerPit"
      ></BaseGridView>
    </v-row>
    <v-row align="center" class="px-2 py-2" no-gutters  v-if="selectedReport=='07'">
      <BaseGridView ref='idGrid7' :headertype="1"
        :editable="true" :multiselect='true'
        :height="limitHeight - 45 "
        :header="headerChild"
      ></BaseGridView>
    </v-row>
    <v-row align="center" class="px-2 py-2" no-gutters  v-if="selectedReport=='08'">
      <BaseGridView ref='idGrid8' :headertype="1"
        :editable="true" :multiselect='true'
        :height="limitHeight - 45 "
        :header="headerMaternity"
      ></BaseGridView>
    </v-row>
    <v-row align="center" class="px-2 py-2" no-gutters  v-if="selectedReport=='09'">
      <BaseGridView ref='idGrid9' :headertype="1"
        :editable="true" :multiselect='true'
        :height="limitHeight - 45 "
        :header="headerResigned"
      ></BaseGridView>
    </v-row>
    <v-row align="center" class="px-2 py-2" no-gutters  v-if="selectedReport=='10'">
      <BaseGridView ref='idGrid10' :headertype="1"
        :editable="true" :multiselect='true'
        :height="limitHeight - 45"
        :header="headerAnnualD"
      ></BaseGridView>
    </v-row>
    <common-code-dialog ref="commoncode"   :multiSelectMode="false" :parentcode="parentCode"></common-code-dialog>
  </v-container>  
</template>






<script>
    import ExcelJS from "exceljs";
    import HROrg from '@/components/part/10/controls/hr_organization.vue';
    import commonDialog from '@/components/dialog/CommonCodeDialog';
  export default {
    layout: 'default',
    middleware: 'user',

    components: {
      HROrg,
      'common-code-dialog' : commonDialog,

    },

    data: () => ({
      commonCodeDialog:false,

      selectedCompany: null,
      selectedReport:'01',
      header1:[],
      headerUnion:[],
      headerBank:[],
      headerSocial:[],
      headerBankIssue:[],
      headerAnnualM:[],
      headerAnnualD:[],
      headerPit:[],
      headerPitHile:[],
      headerResigned:[],
      headerMaternity:[],
      file: null,
      fileSave: null,
      fileName:"",
      parentCode:'',
      selectedYear:'',
    
      isDisabled: true,
      dataList:[],
      report: [],
      bankBranchList:[],
      bankTypeList:[],
      relationList:[],
      socialPlaceList:[],
      healthPlaceList:[],
      orgList:[],
      posTypeList:[],
      resingType:[],
      _sqe: null,
    }),

  

    created() {
      this.createHeader();
      
    },

    watch: {
      
      fileName(value){
        if(value != '' || value != null){
          this.isDisabled = false; 
        }
      },
    },

    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 260 },    },

   
    methods: {

      async prepareCommonData() {
          this.orgchanged();
      },
      async createHeader() {
        this.prepareCommonData();
      },
      selectFile() {
        this.$refs.file.click();
      },
      selectedFile(event){
        const files = event.target.files;
        if (files[0] !== undefined) {
          const fr = new FileReader();
          fr.readAsDataURL(files[0]);
          fr.addEventListener('load', () => {
                      this.file = fr.result;
                      this.fileSave = files[0];
                      this.fileName = files[0].name;
          });
          
         
        }
      },
      async onProcess(){
        const workbook = new ExcelJS.Workbook();
        let startRow = 2;
        let _blob = this._base64ToBlob(this.file);
        let _buffer = await this.blobToArray(_blob);
        let abc = [];
        await workbook.xlsx.load(_buffer)
        var workSheet =  workbook.getWorksheet('Sheet1');
        let arrData = workSheet._rows
        let b= '';
        this._sqe = new Date().getTime();
        for (let i = 3; i <= arrData.length; i++) {
          let dataRow ={}; 
          let currRow = workSheet.getRow(i);
          if(this.selectedReport == '01'){
            this.$refs.idGrid.onClear();
          
            dataRow = {
            _rowstatus: "i",
            NO: currRow.getCell(1).value,
            EMP_ID: currRow.getCell(2).value,
            FULL_NAME: currRow.getCell(3).value,
            NM_RELATION: currRow.getCell(4).value,
            PERSON_ID: currRow.getCell(5).value,
            BIRTH_DT: currRow.getCell(6).value,
            RELATION: currRow.getCell(7).value,
            START_DATE: currRow.getCell(8).value,
            END_DATE: currRow.getCell(9).value,
            REMARK: currRow.getCell(10).value,
            _SQE: this._sqe
            }
            abc.push(dataRow);
          }else if(this.selectedReport == '02'){
            this.$refs.idGrid2.onClear()
          
            dataRow = {
              _rowstatus: "u",
              NO:currRow.getCell(1).value,
              EMP_ID: currRow.getCell(2).value,
              FULL_NAME: currRow.getCell(3).value,
              BANK_TYPE: currRow.getCell(4).value,
              ACCOUNT: currRow.getCell(5).value,
              BANK_BRANCH: currRow.getCell(6).value,
              //ISSUED: currRow.getCell(7).value,
              _SQE: this._sqe
            }
            abc.push(dataRow);  
          }else if(this.selectedReport == '03'){
            this.$refs.idGrid3.onClear()
          
            dataRow = {
              _rowstatus: "u",
              NO: currRow.getCell(1).value,
              EMP_ID: currRow.getCell(2).value,
              FULL_NAME: currRow.getCell(3).value,
              SOCIAL_NO: currRow.getCell(4).value,
              SOCIAL_PLACE: currRow.getCell(5).value,
              HEALTH_N0: currRow.getCell(6).value,
              HEALTH_PLACE: currRow.getCell(7).value,
              INSURANCE_YN: currRow.getCell(8).value,
              UNEMP_YN: currRow.getCell(9).value,
              UNION_YN: currRow.getCell(10).value,
              INSURANCE: currRow.getCell(11).value,
              MONTH: currRow.getCell(12).value,
              _SQE: this._sqe
            }
            abc.push(dataRow);  
          }else if(this.selectedReport == '04'){
            this.$refs.idGrid4.onClear()
            
            dataRow = {
              _rowstatus: "u",
              NO: currRow.getCell(1).value,
              EMP_ID: currRow.getCell(2).value,
              FULL_NAME: currRow.getCell(3).value,
              UNION_YN: currRow.getCell(4).value,
              UNION_DT: currRow.getCell(5).value,
              _SQE: this._sqe
            }
            abc.push(dataRow);  
          }else if(this.selectedReport == '05'){
            this.$refs.idGrid5.onClear()
          
            dataRow = {
              _rowstatus: "u",
              NO: currRow.getCell(1).value,
              EMP_ID: currRow.getCell(2).value,
              FULL_NAME: currRow.getCell(3).value,
              BANK_TYPE: currRow.getCell(4).value,
              ACCOUNT: currRow.getCell(5).value,
              BANK_BRANCH: currRow.getCell(6).value,
              ISSUED_DT: currRow.getCell(7).value,
              _SQE: this._sqe
            }
            abc.push(dataRow); 
          }else if(this.selectedReport == '06'){
            this.$refs.idGrid6.onClear();
            this.$refs.idGridHile.onClear();
          
            dataRow = {
              _rowstatus: "u",
              NO: currRow.getCell(1).value,
              EMP_ID: currRow.getCell(2).value,
              FULL_NAME: currRow.getCell(3).value,
              PIT_NO:currRow.getCell(4).value,
              _SQE: this._sqe
            }
            abc.push(dataRow); 
          }else if(this.selectedReport == '07'){
            this.$refs.idGrid7.onClear();
            dataRow = {
              _rowstatus: "u",
              NO: currRow.getCell(1).value,
              EMP_ID: currRow.getCell(2).value,
              FULL_NAME: currRow.getCell(3).value,
              CHILD_NAME:currRow.getCell(4).value,
              BIRTH_DATE: currRow.getCell(5).value,
              ST_DATE: currRow.getCell(6).value,
              ED_DATE:currRow.getCell(7).value,
              _SQE: this._sqe
            }
            abc.push(dataRow); 
          }else if(this.selectedReport == '08'){
            this.$refs.idGrid8.onClear();
            dataRow = {
              _rowstatus: "u",
              NO: currRow.getCell(1).value,
              EMP_ID: currRow.getCell(2).value,
              FULL_NAME: currRow.getCell(3).value,
              START_DT:currRow.getCell(4).value,
              END_DT: currRow.getCell(5).value,
              _SQE: this._sqe
            }
            abc.push(dataRow); 
          }else if(this.selectedReport == '09'){
            this.$refs.idGrid9.onClear();
            dataRow = {
              _rowstatus: "u",
              NO: currRow.getCell(1).value,
              EMP_ID: currRow.getCell(2).value,
              FULL_NAME: currRow.getCell(3).value,
              LEFT_DT:currRow.getCell(4).value,
              RESIGN_TYPE: currRow.getCell(5).value,
              _SQE: this._sqe
            }
            abc.push(dataRow); 
          }else if(this.selectedReport == '10'){
            this.$refs.idGrid10.onClear()
     
            dataRow = {
              _rowstatus: "u",
              NO: currRow.getCell(1).value,
              EMP_ID: currRow.getCell(2).value,
              FULL_NAME: currRow.getCell(3).value,
              ABSENCE_DT: currRow.getCell(4).value,
              ABSENCE_TIME: currRow.getCell(5).value,
              _SQE: this._sqe
            }
            abc.push(dataRow); 
          }
          
        }
        if(this.selectedReport == '01'){
           this.$refs.idGrid.setDataSource(abc)
        }else if(this.selectedReport == '02'){
           this.$refs.idGrid2.setDataSource(abc)
        }else if(this.selectedReport == '03'){
           this.$refs.idGrid3.setDataSource(abc)
        }else if(this.selectedReport == '04'){
           this.$refs.idGrid4.setDataSource(abc)
        }else if(this.selectedReport == '05'){
           this.$refs.idGrid5.setDataSource(abc)
        }else if(this.selectedReport == '06'){
          await this.$refs.idGridHile.setDataSource(abc)
          let dso = {
            type: "grid",
            selpro:"HR_SEL_1031130_PIT_TMP",
            updpro: "HR_UPD_1031130_PIT_TMP",
            para: [this._sqe],
            elname: [
                '_rowstatus', 'EMP_ID', 'FULL_NAME', 'PIT_NO', '_SQE'
            ],
          }
          await this.$refs.idGridHile.onSave(dso, false);
          // await this.$refs.idGrid6.onSearch(dso);

          const _datas = await this._dsoCall(dso,"select", true);
          let dataRow= [];
          for (let l = 0; l < _datas.length; l++) {
            let dataRow2 = {
              _rowstatus: "u",
              EMP_ID: _datas[l].EMP_ID,
              FULL_NAME: _datas[l].FULL_NAME,
              BIRTH_DT: _datas[l].BIRTH_DT,
              TCO_ORG_PK: _datas[l].TCO_ORG_PK,
              POS_TYPE: _datas[l].POS_TYPE,
              PIT_NO: _datas[l].PIT_NO,
              _SQE: this._sqe
            }
            dataRow.push(dataRow2);
            
          }
          await this.$refs.idGrid6.setDataSource(dataRow)
          

        }else if(this.selectedReport == '07'){
           this.$refs.idGrid7.setDataSource(abc)
        }else if(this.selectedReport == '08'){
           this.$refs.idGrid8.setDataSource(abc)
        }else if(this.selectedReport == '09'){
           this.$refs.idGrid9.setDataSource(abc)
        }else if(this.selectedReport == '10'){
           this.$refs.idGrid10.setDataSource(abc)
        }
       
        this.headerRelation();
      },
      async orgchanged(org_pk, org){
        // if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
        //   this.selectedCompany = org["TCO_COMPANY_PK"];
        this.orgList = await this._getOrgByUser(this.user.PK); 
          this.selectedCompany = this.user.TCO_COMPANY_PK;
          this.report = await this._getReportList('1011300','', this.selectedCompany);

          let parentCodes = [
              "HR0020","HR0116","HR0024", "HR0013", "HR0012", "HR0008", "HR0004"
          ] ;
          let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany);
          this.bankTypeList = listCommonCode[0];
          this.bankBranchList = listCommonCode[1];
          this.relationList = listCommonCode[2];
          this.socialPlaceList = listCommonCode[3];
          this.heakthPlaceList = listCommonCode[4];
          this.posTypeList = listCommonCode[5];
          this.resingType = listCommonCode[6];
          this.headerRelation();
          this.headerBank = [
            { title: ("no"         ) , field:"NO"           , editable: true  , type: ""},
            { title: ("emp_id"         ) , field:"EMP_ID"           , editable: true  , type: ""},
            { title: ("full_name"      ) , field:"FULL_NAME"        , editable: true  , type: "", width: 200},
            { title: ("bank_type"        ) , field:"BANK_TYPE"          , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.bankTypeList}},
            { title: ("account"        ) , field:"ACCOUNT"          , editable: true  , type: "number"},
            { title: ("bank_branch"        ) , field:"BANK_BRANCH"          , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.bankBranchList}},
            //{ title: ("issued"        ) , field:"ISSUED"          , editable: true  , type: ""},
            { title: ("_sequence"        ) , field:"_SQE"          , editable: true  , type: "" ,  hidden: true},
          ]
          this.headerSocial = [
            { title: ("emp_id"         ) , field:"EMP_ID"           , editable: true  , type: ""},
            { title: ("full_name"      ) , field:"FULL_NAME"        , editable: true  , type: "", width: 200},
            { title: ("social_no"        ) , field:"SOCIAL_NO"          , editable: true  , type: ""},
            { title: ("social_place"        ) , field:"SOCIAL_PLACE"          , editable: true , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.socialPlaceList}},
            { title: ("health_no"        ) , field:"HEALTH_N0"          , editable: true  , type: ""},
            { title: ("health_place"        ) , field:"HEALTH_PLACE"          , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.healthPlaceList}},
            { title: ("insurance_yn"        ) , field:"INSURANCE_YN"          , editable: true  , type: "boolean"},
            { title: ("unemp_yn"        ) , field:"UNEMP_YN"          , editable: true  , type: "boolean"},
            { title: ("union_yn"        ) , field:"UNION_YN"          , editable: true  , type: "boolean"},
            { title: ("month"        ) , field:"MONTH"          , editable: true  , type: ""},
            { title: ("_sequence"        ) , field:"_SQE"          , editable: true  , type: "" ,  hidden: true},
          ]
          this.headerUnion = [
            { title: ("emp_id"         ) , field:"EMP_ID"           , editable: true  , type: ""},
            { title: ("full_name"      ) , field:"FULL_NAME"        , editable: true  , type: "", width: 200},
          
            { title: ("union_yn"        ) , field:"UNION_YN"          , editable: true  , type: "boolean"},
            { title: ("union_dt"        ) , field:"UNION_DT"          , editable: false  , type: "date"},
            { title: ("_sequence"        ) , field:"_SQE"          , editable: true  , type: "" ,  hidden: true},
          ]
          this.headerBankIssue = [
            { title: ("emp_id"         ) , field:"EMP_ID"           , editable: true  , type: ""},
            { title: ("full_name"      ) , field:"FULL_NAME"        , editable: true  , type: "", width: 200},
            { title: ("bank_type"        ) , field:"BANK_TYPE"          , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.bankTypeList}},
            { title: ("account"        ) , field:"ACCOUNT"          , editable: true  , type: "number"},
            { title: ("bank_branch"        ) , field:"BANK_BRANCH"          , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.bankBranchList}},
            { title: ("issued_dt"        ) , field:"ISSUED_DT"          , editable: true  , type: "date"},
            { title: ("_sequence"        ) , field:"_SQE"          , editable: true  , type: "" ,  hidden: true},
          ]
          this.headerAnnualD = [
            { title: ("emp_id"         ) , field:"EMP_ID"           , editable: true  , type: ""},
            { title: ("full_name"      ) , field:"FULL_NAME"        , editable: true  , type: "", width: 200},
            { title: ("absent_date"        ) , field:"ABSENCE_DT"          , editable: false  , type: "date"},
            { title: ("absent_housr"        ) , field:"ABSENCE_TIME"          , editable: true  , type: ""},
            { title: ("_sequence"        ) , field:"_SQE"          , editable: true  , type: "" ,  hidden: true},
          ]
          this.headerPit = [
            { title: ("emp_id"         ) , field:"EMP_ID"           , editable: true  , type: ""},
            { title: ("full_name"      ) , field:"FULL_NAME"        , editable: true  , type: "", width: 200},
            { title: ("birth_date"        ) , field:"BIRTH_DT"          , editable: false  , type: "date"},
            { title: ("department"        ) , field:"TCO_ORG_PK"          , editable: false  ,  type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.orgList}},
            { title: ("position"        ) , field:"POS_TYPE"          , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.posTypeList}},
            { title: ("pit_no"        ) , field:"PIT_NO"          , editable: true  , type: ""},
            { title: ("_sequence"        ) , field:"_SQE"          , editable: true  , type: "" ,  hidden: true},
          ]
          this.headerPitHile = [
            { title: ("emp_id"         ) , field:"EMP_ID"           , editable: true  , type: ""},
            { title: ("full_name"      ) , field:"FULL_NAME"        , editable: true  , type: "", width: 200},
            { title: ("pit_no"        ) , field:"PIT_NO"          , editable: false  , type: ""},
            { title: ("_sequence"        ) , field:"_SQE"          , editable: true  , type: "" ,  hidden: true},
          ]
          this.headerChild = [
            { title: ("emp_id"         ) , field:"EMP_ID"           , editable: true  , type: ""},
            { title: ("full_name"      ) , field:"FULL_NAME"        , editable: true  , type: "", width: 200},
            { title: ("child_name"        ) , field:"CHILD_NAME"          , editable: true  , type: ""},
            { title: ("birth_dt_child"        ) , field:"BIRTH_DATE"          , editable: true  , type: "date" },
            { title: ("start_date"        ) , field:"ST_DATE"          , editable: true  , type: "date" },
            { title: ("end_date"        ) , field:"ED_DATE"          , editable: true  , type: "date" },
            { title: ("_sequence"        ) , field:"_SQE"          , editable: true  , type: "" ,  hidden: true},
          ]
          this.headerResigned = [
            { title: ("emp_id"         ) , field:"EMP_ID"           , editable: true  , type: ""},
            { title: ("full_name"      ) , field:"FULL_NAME"        , editable: true  , type: "", width: 200},
            { title: ("left_date"        ) , field:"LEFT_DT"          , editable: true  , type: "date" },
            { title: ("resign_type"        ) , field:"RESIGN_TYPE"          , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.resingType} },
            { title: ("_sequence"        ) , field:"_SQE"          , editable: true  , type: "" ,  hidden: true},
          ]
          this.headerMaternity = [
            { title: ("emp_id"         ) , field:"EMP_ID"           , editable: true  , type: ""},
            { title: ("full_name"      ) , field:"FULL_NAME"        , editable: true  , type: "", width: 200},
            { title: ("start_dt"        ) , field:"START_DT"          , editable: true  , type: "date" },
            { title: ("end_dt"        ) , field:"END_DT"          , editable: true  , type: "date" },
            { title: ("_sequence"        ) , field:"_SQE"          , editable: true  , type: "" ,  hidden: true},
          ]
        // }
      },


      headerRelation(){
        this.header1 = [
          { title: ("no"         ) , field:"NO"           , editable: true  , type: ""},
          { title: ("emp_id"         ) , field:"EMP_ID"           , editable: true  , type: ""},
          { title: ("full_name"      ) , field:"FULL_NAME"        , editable: true  , type: "", width: 200},
          { title: ("name_relation"      ) , field:"NM_RELATION"        , editable: true  , type: "", width: 200},
          { title: ("person_id"      ) , field:"PERSON_ID"        , editable: true  , type: ""},
          { title: ("birth_dt"      ) , field:"BIRTH_DT"        , editable: true  , type: "date", width: 100},
          { title: ("relation"      ) , field:"RELATION"        , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.relationList}},
          { title: ("start_dt"      ) , field:"START_DATE"        , editable: true  , type: "date", width: 100},
          { title: ("end_dt"      ) , field:"END_DATE"        , editable: true  , type: "date", width: 100},
          { title: ("remark"      ) , field:"REMARK"        , editable: true  , type: ""},
        ]
      },
      async onSave() {
        if(this.selectedReport == '01'){
          let dso = {
            type: "grid",
            selpro:"HR_SEL_1011300_RELATION",
            updpro: "HR_UPD_1011300_RELATION",
            para: [this._sqe],
            elname: [
                '_rowstatus', 'EMP_ID', 'NM_RELATION' , 'PERSON_ID', 'BIRTH_DT', 'RELATION', 'START_DATE', 'END_DATE', 'REMARK', '_SQE'	
            ],
          }
          await this.$refs.idGrid.onSave(dso);
        }else if(this.selectedReport == '02'){
          let dso = {
            type: "grid",
            selpro:"HR_SEL_1011300_IMP_BANK",
            updpro: "HR_UPD_1011300_IMP_BANK",
            para: [this._sqe],
            elname: [
                '_rowstatus', 'EMP_ID', 'BANK_TYPE' , 'ACCOUNT', 'BANK_BRANCH', '_SQE'	
            ],
          }
          await this.$refs.idGrid2.onSave(dso);
        }else if(this.selectedReport == '03'){
          let dso = {
            type: "grid",
            selpro:"HR_SEl_1011300_IMP_INSU",
            updpro: "HR_UPD_1011300_IMP_INSU",
            para: [this._sqe],
            elname: [
                '_rowstatus', 'EMP_ID', 'SOCIAL_NO' , 'SOCIAL_PLACE', 'HEALTH_N0', 'HEALTH_PLACE', 'INSURANCE_YN','UNEMP_YN','UNION_YN','MONTH','INSURANCE','_SQE'	
            ],
          }
          await this.$refs.idGrid3.onSave(dso);
        }else if(this.selectedReport == '04'){
          let dso = {
            type: "grid",
            selpro: 'HR_SEL_1011300_IMP_UNION_INFO',
            updpro: "HR_upd_1011300_imp_union_info",
            para: [this._sqe],
            elname: [
                '_rowstatus', 'EMP_ID', 'UNION_YN' , 'UNION_DT','_SQE'	
          ],
          }
          await this.$refs.idGrid4.onSave(dso);
        }else if(this.selectedReport == '05'){
          let dso = {

            type: "grid",
            selpro: 'hr_sel_1011300_imp_bank_dt',
            updpro: "hr_upd_1011300_imp_bank_dt",
            para: [this._sqe],
            elname: [
                '_rowstatus', 'EMP_ID', 'BANK_TYPE' , 'ACCOUNT','BANK_BRANCH','ISSUED_DT','_SQE'	
            ],
          }
          await this.$refs.idGrid5.onSave(dso);
        }else if(this.selectedReport == '10'){
          let dso = {

            type: "grid",
            selpro: 'HR_SEL_1031130_IMP_ALE_DATE',
            updpro: "HR_UPD_1031130_IMP_ALE_DATE",
            para: [this._sqe],
            elname: [
                '_rowstatus', 'EMP_ID', 'ABSENCE_DT' , 'ABSENCE_TIME','_SQE'	
            ],
          }
          await this.$refs.idGrid10.onSave(dso);
        }else if(this.selectedReport == '06'){
          let dso = {

            type: "grid",
            selpro: 'HR_SEL_1031130_PIT_NO',
            updpro: "HR_UPD_1031130_PIT_NO",
            para: [this._sqe],
            elname: [
                '_rowstatus', 'EMP_ID', 'PIT_NO','_SQE'
            ],
          }
          await this.$refs.idGrid6.onSave(dso);
        }else if(this.selectedReport == '07'){
          let dso = {

            type: "grid",
            selpro: 'HR_SEL_1011300_CHILD',
            updpro: "HR_UPD_1011300_CHILD",
            para: [this._sqe],
            elname: [
                '_rowstatus', 'EMP_ID', 'FULL_NAME' , 'CHILD_NAME','BIRTH_DATE', 'ST_DATE', 'ED_DATE','_SQE'	
            ],
          }
          await this.$refs.idGrid7.onSave(dso);
        }else if(this.selectedReport == '09'){
          let dso = {

            type: "grid",
            selpro: 'HR_SEL_1011300_RESIGN',
            updpro: "HR_UPD_1031130_RESIGN",
            para: [this._sqe],
            elname: [
                '_rowstatus', 'EMP_ID', 'FULL_NAME' , 'LEFT_DT','RESIGN_TYPE','_SQE'	
            ],
          }
          await this.$refs.idGrid9.onSave(dso);
        }else if(this.selectedReport == '08'){
          let dso = {

            type: "grid",
            selpro: 'HR_SEL_1011300_MATERNITY',
            updpro: "HR_UPD_1011300_MATERNITY",
            para: [this._sqe],
            elname: [
                '_rowstatus', 'EMP_ID', 'FULL_NAME' , 'START_DT','END_DT','_SQE'	
            ],
          }
          await this.$refs.idGrid8.onSave(dso);
        }
        
      },
      async onReport() {
        let reportInfo = this.report.find( q => q["CODE"] == this.selectedReport);
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_extension = reportInfo.EXTENSION;
        let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
        let excel = [];
        excel = [
                {
                    sheet: 1,
                // insertRange: [{ range: "A2:E5", proc: "HR_RPT_1011070_EMP_RPT_HOL" ,params: [this.selectedCompany,this.selectedOrg]}],
                },
        ];
        if(!report_path) {
            this.showNotification( "danger", this.$t("please_select_report"), "", 4000 );
            return;
          }
  
          this.isProcessing = true;
  
          let res = null;
          if(report_extension === ".xlsx") {
            res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
          } else {
            res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,doc: JSON.stringify(doc), reporttype:"word"  } }  );
          }

          if(res && res.size > 0){
            this._ExcelSaveAs(res, report_name); 
          } else {
            this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
          }

      },
      openGridDialog(value){
          if (value === 'Relation') {
            this.parentCode = 'HR0024';
            this.filterCommon = null;
          }
          if (value === 'Infor') {
            this.parentCode = 'HR0020';
            this.filterCommon = null;
          }
          if (value === 'Branch') {
            this.parentCode = 'HR0116';
            this.filterCommon = null;
          }
          if (value === 'Social') {
            this.parentCode = 'HR0013';
            this.filterCommon = null;
          }
          if (value === 'Health') {
            this.parentCode = 'HR0012';
            this.filterCommon = null;
          }
          if (value === 'Resigned') {
            this.parentCode = 'HR0004';
            this.filterCommon = null;
          }
          this.$refs.commoncode.dialogIsShow = true;
        
      },
      
      
    }
  }
</script>
