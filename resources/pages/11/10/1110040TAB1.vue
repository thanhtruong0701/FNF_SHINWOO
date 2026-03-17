<template>
  <v-container fluid class="py-0">
    <v-row dense>
      <v-col md="3" v-show="showUI">
        <v-row dense>
          <v-col md="12">
            <BaseSelect :label="$t('org')" v-model="modelEmpSearch.lstOrg" :lstData="dataEmpList.orgList" item-value="PK" item-text="TEXT" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <BaseInput :label="$t('emp_id_name')" v-model="modelEmpSearch.txtEmp" />
          </v-col>
          <v-col cols="12">
            <BaseSelect :label="$t('status')" v-model="modelEmpSearch.status" :lstData="statusList" item-value="value" item-text="text" :text_all="$t('all')" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="10">
            <BaseCheckbox :label="$t('picture_yn')" v-model="modelEmpSearch.cbPicture" />
          </v-col>
          <v-col md="2">
            <div class="d-flex justify-center">
              <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onClick('empSearch')" />
            </div>
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col cols="12">
            <DataGridView 
              overflowDiv="overlay"
              select_mode="Single"
              ref="grdEmpSearch"
              :max_height="620"
              @cellClick="onClick('grdEmpSearch')"
              sel_procedure="vs_sel_1110040_emp"
              :filter_paras="[
                this.modelEmpSearch.lstOrg,
                this.modelEmpSearch.txtEmp,
                this.modelEmpSearch.status,
                this.modelEmpSearch.cbPicture ? 'Y' : 'N',
              ]" 
              :header="[
                { 
                  dataField: 'ROWNUM', 
                  caption: $t('seq'), 
                  allowEditing: false 
                },
                {
                  dataField: 'EMP_ID',
                  caption: this.$t('emp_id'),
                  allowEditing: false,
                },
                {
                  dataField: 'FULL_NAME',
                  caption: this.$t('full_name'),
                  allowEditing: false,
                },
              ]" 
            />
          </v-col>
        </v-row>
      </v-col>
      <v-col :md="showUI ? 3 : 6" align="center">
        <v-row dense>
          <v-col md="6" class="d-flex justify-start">
            <BaseButton btn_type="icon" :icon_type="showUI ? 'left' : 'right'" :btn_text="showUI ? $t('hide') : $t('show')" @onclick="showUI = !showUI" />
          </v-col>
          <v-col md="6" class="d-flex justify-end">
            <BaseButton btn_type="icon" icon_type="attachment" :btn_text="$t('attach_photo')" @onclick="onClick('attachPhoto')" />
            <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear_photo')" @onclick="onClick('clearPhoto')" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <DataGridView 
              overflowDiv="overlay"
              select_mode="Single" 
              ref="grdEmpPhoto" 
              :max_height="363" 
              sel_procedure="VS_SEL_1110040_PHOTO_NOCACHE"
              upd_procedure="VS_UPD_1110040_PHOTO_NOCACHE"
              :filter_paras="[
                this.modelEmpVal.PK,
              ]"
              :update_paras="[
                'SEQ',
                'PHOTO_PK',
                'THR_EMPLOYEE_PK'
              ]"
              :imageBlobSize="100"
              @onRowDblClick="handleRowDblClick2"
              :header="[
                { 
                  dataField: 'SEQ', 
                  caption: $t('seq'), 
                  allowEditing: false 
                },
                {
                  dataField: 'TYPE',
                  caption: this.$t('type'),
                  allowEditing: false,
                },
                {
                  dataField: 'PHOTO',
                  caption: this.$t('photo'),
                  allowEditing: false,
                  dataType: 'imageBlob',
                  cssClass: 'text-center'
                },
              ]"
            />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="4">
            <BaseInput readonly :label="$t('emp_id')" v-model="modelEmpVal.txtEmpID" />
          </v-col>
          <v-col md="8">
            <BaseInput readonly :label="$t('full_name')" v-model="modelEmpVal.txtFullName" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <BaseInput readonly :label="$t('org')" v-model="modelEmpVal.txtOrg" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <BaseInput readonly :label="$t('permanent_addr')" v-model="modelEmpVal.txtPermanentAddr" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <BaseInput readonly :label="$t('present_addr')" v-model="modelEmpVal.txtPresentAddr" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="6">
            <BaseDatePicker readonly :label="$t('join_dt')" v-model="modelEmpVal.dtJoin" />
          </v-col>
          <v-col md="6">
            <BaseDatePicker readonly :label="$t('left_dt')" v-model="modelEmpVal.dtLeft" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="6">
            <BaseInput readonly :label="$t('access_time_group_code')" v-model="modelEmpVal.txtAccessTimeGroupCode" />
          </v-col>
          <v-col md="6">
            <BaseInput readonly :label="$t('resign_type')" v-model="modelEmpVal.txtResign" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="6">
            <BaseInput readonly :label="$t('job')" v-model="modelEmpVal.txtJob" />
          </v-col>
          <v-col md="6">
            <BaseInput readonly :label="$t('position')" v-model="modelEmpVal.txtPosition" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <BaseInput readonly :label="$t('work_group')" v-model="modelEmpVal.txtWorkGroup" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <BaseInput readonly :label="$t('emp_type')" v-model="modelEmpVal.txtEmpType" />
          </v-col>
        </v-row>
      </v-col>
      <v-col md="6">
        <v-row dense>
          <v-col md="2">
            <BaseSelect :label="$t('terminal')" v-model="modelTerSearch.lstTerminal" :lstData="dataTerList.terminalList" item-value="PK" item-text="TER_ID" :text_all="$t('all')" />
          </v-col>
          <v-col md="4">
            <div class="d-flex align-center justify-space-between">
              <BaseDatePicker default :label="$t('form_dt')" v-model="modelTerSearch.dtFrom" />
              <div class="mx-2"></div>
              <BaseDatePicker default :label="$t('to_dt')" v-model="modelTerSearch.dtTo" />
            </div>
          </v-col>
          <v-col md="3">
            <BaseInput :label="$t('emp_id_name')" v-model="modelTerSearch.txtEmp" />
          </v-col>
          <v-col md="2" align-self="end">
            <BaseCheckbox :label="$t('guest_yn')" true-value="Y" false-value="N" v-model="guestYN" />
          </v-col>
          <v-col md="1">
            <div class="d-flex justify-center">
              <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onClick('terSearch')" />
            </div>
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col cols="12">
            <DataGridView 
              overflowDiv="overlay"
              select_mode="Single" 
              ref="grdTerSearch" 
              :max_height="741" 
              sel_procedure="VS_SEL_1110040_ENTER_LIST" 
              :filter_paras="[
                modelTerSearch.lstTerminal,
                modelTerSearch.dtFrom,
                modelTerSearch.dtTo,
                modelTerSearch.txtEmp,
                guestYN
              ]"
              :header="headers"
              :imageBlobSize="100"
              @onRowDblClick="handleRowDblClick"
            />
          </v-col>
        </v-row>
      </v-col>
    </v-row>
    <v-dialog :max-width="(windowWidth/3)" v-model="confirmDialog">
      <v-card>
        <v-card-title class="headline warning white--text py-2">
          <span>{{ $t("photo_exist_do_you_want_to_update") }}</span>
          <v-spacer></v-spacer>
          <v-icon dark @click="confirmDialog = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary6" text @click="confirmDialog = false">{{$t('no')}}</v-btn>
          <v-btn color="primary6" dark depressed @click="onClick('mappingFace')">{{$t('yes')}}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-file-input
      ref="refFile"
      prepend-icon="mdi-paperclip"
      :label="$t('attach_file')"
      @change="changeFile"
      v-model="modelEmpPhotoVal.file"
      v-show="false"
    ></v-file-input>
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  data: () => ({
    dataEmpList: {
      orgList: [],
    },
    dataTerList: {
      terminalList: [],
    },
    modelEmpSearch: {
      lstOrg: null,
      txtEmp: null,
      status: "",
      cbPicture: false
    },
    modelTerSearch: {
      lstTerminal: null,
      dtFrom: null,
      dtTo: null,
      txtEmp: ''
    },
    modelEmpVal: {
      _rowstatus: '',
      PK: '',
      imgFace: null,
      txtEmpID: null,
      txtFullName: null,
      txtOrg: null,
      txtPermanentAddr: null,
      txtPresentAddr: null,
      dtJoin: null,
      dtLeft: null,
      txtAccessTimeGroupCode: null,
      txtResign: null,
      txtJob: null,
      txtPosition: null,
      txtWorkGroup: null,
      txtEmpType: null,
    },
    modelEmpPhotoVal: {
      file: null,
      proc: "SYS_UPD_FILE",
      folder: "File",
      tes_file_pk: 0,
      table_name: "TC_FSBINARY",
      master_table: "THR_EMPLOYEE",
      master_table_pk: 0,
    },
    selectedTerRow: null,
    confirmDialog: false,
    showUI: true,
    guestYN: "N"
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    headers() {
      const self = this;
      return [
        {
          dataField: 'CRT_DT',
          caption: this.$t('date'),
          allowEditing: false,
          dataType: 'datetime'
        },
        {
          dataField: 'USER_ID',
          caption: this.$t('type'),
          allowEditing: false,
          customizeText: function({ value }) {
            if(value === "-1") {
              return self.$t('guest')
            }
            return self.$t('employee')
          },
        },
        {
          dataField: 'ORG_NM',
          caption: this.$t('org'),
          allowEditing: false
        },
        {
          dataField: 'EMP_ID',
          caption: this.$t('id'),
          allowEditing: false
        },
        {
          dataField: 'FULL_NAME',
          caption: this.$t('full_name'),
          allowEditing: false
        },
        {
          dataField: 'PICTURE',
          caption: this.$t('picture'),
          allowEditing: false,
          dataType: 'imageBlob',
          cssClass: 'text-center'
        },
        {
          dataField: 'TEMPERATURE',
          caption: this.$t('temperature'),
          alignment: 'center',
          allowEditing: false
        },
        {
          dataField: 'TER_ID',
          caption: this.$t('terminal_id'),
          allowEditing: false
        }
      ]
    },
    statusList() {
      return [
        { value: 'A', text: this.$t('active') },
        { value: 'R', text: this.$t('resign') }
      ]
    }
  },

  async created() {
    this.initViewAsync();
  },

  methods: {
    async initViewAsync() {
      this.dataEmpList.orgList = await this._getOrgByUser(this.user.PK);
      const dso_terminal_list = { type: "list", selpro: "VS_SEL_1110040_TER_LIST" };
      const result_terminal_list = await this._dsoCall(dso_terminal_list, "select", false);
      this.dataTerList.terminalList = result_terminal_list ? result_terminal_list : []
    },

    async onClick(pos) {
      switch (pos) {
        case 'empSearch':
          this.$refs.grdEmpSearch.loadData();
          break;
        case 'grdEmpSearch':
          const data = this.$refs.grdEmpSearch.selectedDatas[0];
          this.modelEmpVal.PK = data.PK;
          this.modelEmpVal.imgFace = data.PHOTO_PK;
          this.modelEmpVal.txtEmpID = data.EMP_ID;
          this.modelEmpVal.txtFullName = data.FULL_NAME;
          this.modelEmpVal.txtOrg = data.ORG_NAME;
          this.modelEmpVal.txtPermanentAddr = data.PERMANENT_ADDR;
          this.modelEmpVal.txtPresentAddr = data.PRESENT_ADDR;
          this.modelEmpVal.dtJoin = data.JOIN_DT;
          this.modelEmpVal.dtLeft = data.LEFT_DT;
          this.modelEmpVal.txtAccessTimeGroupCode = data.ACCESS_TIME_GROUP_CODE;
          this.modelEmpVal.txtResign = data.RESIGN;
          this.modelEmpVal.txtJob = data.JOB;
          this.modelEmpVal.txtPosition = data.POSITION;
          this.modelEmpVal.txtWorkGroup = data.WORK_GROUP;
          this.modelEmpVal.txtEmpType = data.EMP_TYPE;
          this.modelEmpPhotoVal.master_table_pk = data.PK;
          this.$refs.grdEmpPhoto.loadData();
          break;
        case 'terSearch':
          this.$refs.grdTerSearch.loadData();
          break;
        case 'confirmMappingFace':
          this.confirmMappingFace();
          break;
        case 'mappingFace':
          this.mappingFace();
          break;
        case 'attachPhoto':
          if(!this.$refs.grdEmpPhoto.selectedDatas.length){
            this.showNotification('warning', this.$t('attach_photo'), this.$t('please_select_photo_type_to_attach_photo'));
          }
          else{
            this.$refs.refFile.$refs.input.click();
          }
          break;
        case 'clearPhoto':
          if(!this.$refs.grdEmpPhoto.selectedDatas.length){
            this.showNotification('warning', this.$t('attach_photo'), this.$t('please_select_photo_type_to_clear_photo'));
          }
          else{
            this.$refs.grdEmpPhoto.selectedDatas[0]._rowstatus = "u";
            this.$refs.grdEmpPhoto.selectedDatas[0].PHOTO_PK = null;
            this.onClick("savePhoto");
          }
          break;
        case 'savePhoto':
          this.$refs.grdEmpPhoto.saveData();
          break;
      }
    },

    handleRowDblClick({ data, rowType }) {
      if(!this.$refs.grdEmpPhoto.selectedDatas.length){
        this.showNotification('warning', this.$t('attach_photo'), this.$t('please_select_photo_type_to_confirm_mapping_face'));
      }
      else{
        if(rowType === "data") {
          if(data) {
            this.selectedTerRow = {...data}
            this.confirmMappingFace();
          }
        }
      }
    },

    handleRowDblClick2({ data, rowType }) {
      this.onClick("attachPhoto");
    },

    confirmMappingFace() {
      if(!this.modelEmpVal.PK) {
        return this.showNotification("danger", this.$t('please_select_an_employee'), '')
      } 
      if(!this.selectedTerRow) {
        return this.showNotification("danger", this.$t('please_select_a_person_face_on_terminal_list'), '')
      }
      if(this.modelEmpVal.imgFace >= 0) {
        this.confirmDialog = true;
        return;
      }
    },

    async mappingFace() {
      try {
        const res = await this.$axios.$post('dso/callproc', { proc: 'VS_UPD_1110040_FACE_MAP', para: [ this.selectedTerRow.PK, this.modelEmpVal.PK, this.$refs.grdEmpPhoto.selectedDatas[0].SEQ ] })
        if(res?.success && res?.data) {
          this.showNotification('success', this.$t('mapping_face_success'), '')
          this.onClick("grdEmpSearch")
          // this.onClick('empSearch')
        } else {
          this.showNotification('danger', this.$t('mapping_face_failed'), res.message)
        }
      } catch (error) {
        this.showNotification('danger', this.$t('mapping_face_failed'), error.message)
      } finally {
        this.confirmDialog = false
      }
    },

    async changeFile(file) {
      if (file == "" || file == "undefined") {
        return;
      }
      this.file = file;
      const formData = new FormData();
      formData.append("file", this.modelEmpPhotoVal.file);
      formData.append("proc", this.modelEmpPhotoVal.proc);
      formData.append("folder", this.modelEmpPhotoVal.folder);
      formData.append("para", JSON.stringify([
        this.modelEmpPhotoVal.tes_file_pk,
        this.modelEmpPhotoVal.table_name,
        this.modelEmpPhotoVal.master_table,
        this.modelEmpPhotoVal.master_table_pk,
      ]));

      const res = await this.$axios({
        method: "post",
        url: "/dso/uploadfile",
        data: formData,
      });

      if (res.data.data) {
        this.$refs.grdEmpPhoto.selectedDatas[0]._rowstatus = "u";
        this.$refs.grdEmpPhoto.selectedDatas[0].PHOTO_PK = res.data.data.p_rtn_cur[0].PK;
        this.modelEmpPhotoVal.file = null;
        this.onClick("savePhoto");
      }
    },
  },
};
</script>
