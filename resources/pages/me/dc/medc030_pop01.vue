<template>
  <v-dialog id="casting-d-entry-dialog" max-width="1000" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("casting-d-entry") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pt-0">
        <v-row class="pt-1" dense>
          <v-col md="12" class="d-flex justify-end">
            <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClick('new')"/>
            <BaseButton icon_type="new" :btn_text="$t('new_revision')" @onclick="onClick('new_revision')" :disabled="!modelMaster.PK"/>
            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('delete')" :disabled="!modelMaster.PK"/>
            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('save')"/>
          </v-col>
          <v-col md="6">
            <BaseInput readonly :label="$t('casting_a_mold')" v-model="modelMaster.MOLD_NAME" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('mold')">
              <template v-slot:append>
                <div class="d-flex">
                  <BaseIcon icon_size icon_type="popup" @click="onClick('mold')"/>
                </div>
              </template>
            </BaseInput>
          </v-col>
          <v-col md="6">
            <BaseSelect item-value="CODEKEY" item-text="CODEDESC" :label="$t('casting_machine_no')" :lstData="machineList" v-model="modelMaster.TLG_PB_LINE_PK" :text_all="$t('none')"/>
          </v-col>
          <v-col md="6">
            <BaseInput readonly :label="$t('main_charger')" v-model="modelMaster.MAIN_EMP_NAME" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('main_charger')">
              <template v-slot:append>
                <div class="d-flex">
                  <BaseIcon icon_size icon_type="popup" @click="onClick('main_charger')"/>
                </div>
              </template>
            </BaseInput>
          </v-col>
          <v-col md="6">
            <BaseInput readonly :label="$t('sub_charger')" v-model="modelMaster.SUB_EMP_NAME" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('sub_charger')">
              <template v-slot:append>
                <div class="d-flex">
                  <BaseIcon icon_size icon_type="popup" @click="onClick('sub_charger')"/>
                </div>
              </template>
            </BaseInput>
          </v-col>
          <v-col md="6">
            <BaseInput :label="$t('material_lot_no_1')" v-model="modelMaster.MAT_LOT_NO_1"/>
          </v-col>
          <v-col md="6">
            <BaseInput :label="$t('material_lot_no_2')" v-model="modelMaster.MAT_LOT_NO_2"/>
          </v-col>
          <v-col md="6">
            <b>{{ $t("document") }}</b>
          </v-col>
          <v-col md="6" class="d-flex justify-end">
            <BaseButton icon_type="attach" :btn_text="$t('attached_file')" @onclick="onClick('attached_file')"/>
            <BaseButton icon_type="download" :btn_text="$t('download_file')" @onclick="onClick('download_file')" :disabled="!modelMaster.TES_FILE_PK"/>
            <BaseButton icon_type="delete" :btn_text="$t('delete_file')" @onclick="onClick('delete_file')" :disabled="!modelMaster.TES_FILE_PK"/>
          </v-col>
          <v-col md="6">
            <BaseInput readonly :label="$t('doc_no')" v-model="modelMaster.DOC_NO"/>
          </v-col>
          <v-col md="6">
            <BaseInput readonly :label="$t('file_name')" v-model="modelMaster.FILE_NAME"/>
          </v-col>
          <v-col md="6">
            <BaseInput readonly :label="$t('revision')" v-model="modelMaster.REVISION"/>
          </v-col>
          <v-col md="6">
            <BaseDatePicker readonly :label="$t('revision_date')" v-model="modelMaster.REVISION_DATE" default/>
          </v-col>
          <v-col md="12">
            <BaseInput :label="$t('remark')" v-model="modelMaster.REMARK"/>
          </v-col>
        </v-row>
      </v-container>
    </v-card>
    <MoldItemDialog ref="refMoldItemDialog" @callBackData="callBackMoldItem"/>
    <EmployeeDialog ref="refEmpMain" @callBackData="callBackEmpMain"/>
    <EmployeeDialog ref="refEmpSub" @callBackData="callBackEmpSub"/>
    <v-file-input ref="refFile" prepend-icon="mdi-paperclip" :label="$t('attached_file')" @change="changeFile" v-model="modelFile.file" v-show="false"/>
  </v-dialog>
</template>

<script>
export default {
  name: "casting-a-entry-dialog",
  components: {
    MoldItemDialog: () => import("@/components/dialog/MoldItemDialog"),
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
  },

  props: {},

  data: () => ({
    dialogIsShow: false,
    machineList: [],
    modelMaster: {
      _rowstatus: null,
      PK: null,
      TLG_MA_MOLD_PK: null,
      MOLD_NAME: null,
      TLG_IT_ITEM_PK: null,
      TLG_PB_LINE_PK: null,
      MAIN_EMP_PK: null,
      MAIN_EMP_NAME: null,
      SUB_EMP_PK: null,
      SUB_EMP_NAME: null,
      MAT_LOT_NO_1: null,
      MAT_LOT_NO_2: null,
      DOC_NO: null,
      REVISION: null,
      REVISION_DATE: null,
      FILE_NAME: null,
      REMARK: null,
      TES_FILE_PK: null,
      FILE_CONTENT: null,
      FILE_NAME: null,
    },
    modelFile: {
      file: null,
      proc: "SYS_INS_ATTACHMENTS_DIALOG",
      folder: "File",
      tes_file_pk: null,
      table_name: "TES_FILE",
      master_table: "TLG_PRO_CASTING_DOC",
      master_table_pk: null,
    },
  }),
  async created() {
    await this.initDataList();
    await this.initModel();
    
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  watch: {
    dialogIsShow(val) {
      if (val === true) {
        if(this.modelMaster.PK){
          this.dsoMaster("select");
        }
        else{
          this.initModel();
        }
      }
      else{
        this.callBackData();
      }
    },
  },

  methods: {
    async onClick(pos) {
      switch (pos) {
        case "mold":
          this.$refs.refMoldItemDialog.dialogIsShow = true;
          break;
        case "main_charger":
          this.$refs.refEmpMain.dialogIsShow = true;
          break;
        case "sub_charger":
          this.$refs.refEmpSub.dialogIsShow = true;
          break;
        case "new":
          this.initModel();
          break;
        case "new_revision":
          this.modelMaster._rowstatus = "r";
          this.dsoMaster("select");
          break;
        case "delete":
          this.modelMaster._rowstatus = "d";
          this.dsoMaster("update");
          break;
        case "save":
          if (this.modelMaster.TLG_MA_MOLD_PK == null) {
            this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_casting_a_mold"));
            return;
          } else if (this.modelMaster.TLG_PB_LINE_PK == null) {
            this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_casting_machine_no"));
            return;
          } else if (this.modelMaster.MAIN_EMP_PK == null) {
            this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_main_charger"));
            return;
          } else if (this.modelMaster.SUB_EMP_PK == null) {
            this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_sub_charger"));
            return;
          } else {
            this.dsoMaster("update");
          }
          break;
        case "attached_file":
          this.$refs.refFile.$refs.input.click();
          break;
        case "download_file":
        saveAs(new Blob([new Uint8Array(this.modelMaster.FILE_CONTENT.data)], {type: "application/octet-stream",}), [this.modelMaster.FILE_NAME]);
          break;
        case "delete_file":
          await this._dsoCall({type: "process", updpro: "SYS_DEL_ATTACHMENTS_DIALOG", para: ["d", this.modelMaster.TES_FILE_PK, this.modelFile.table_name]}, 'update', false).then((res) => {
            this.modelMaster.TES_FILE_PK = null;
            this.modelMaster.FILE_NAME = null;
            this.modelMaster.FILE_CONTENT = null;
          });
          break;
      }
    },

    async dsoMaster(action) {
      await this._dsoCall(
        {
          type: "control",
          selpro: "LG_SEL_MEDC030_POP01_NOCACHE",
          updpro: "LG_UPD_MEDC030_POP01_NOCACHE",
          para: [this.modelMaster.PK],
          elname: [
            "_rowstatus",
            "PK",
            "TLG_MA_MOLD_PK",
            "TLG_IT_ITEM_PK",
            "TLG_PB_LINE_PK",
            "MAIN_EMP_PK",
            "SUB_EMP_PK",
            "MAT_LOT_NO_1",
            "MAT_LOT_NO_2",
            "REMARK",
            "TES_FILE_PK",
          ],
          data: this.modelMaster,
        }, action, false ).then((res) => {
          if (res) {
            switch (action) {
              case "select":
                if(this.modelMaster._rowstatus == "r"){
                  this.modelMaster = { ...res };
                  this.initRevisionModel();
                }
                else{
                  this.modelMaster = { ...res };
                  this.modelMaster._rowstatus = "u";
                }
                break;
              case "update":
                switch (this.modelMaster._rowstatus) {
                  case "i":
                    this.modelMaster = { ...res };
                    this.modelMaster._rowstatus = "u";
                    break;
                  case "u":
                    this.modelMaster = { ...res };
                    this.modelMaster._rowstatus = "u";
                    break;
                  case "d":
                    this.onClick("new");
                    break;
                }
                break;
            }
          }
      });
    },

    async changeFile(file) {
      if (file == "" || file == "undefined") {
        return;
      }
      this.modelFile.master_table_pk = this.modelMaster.PK;
      const formData = new FormData();
      formData.append("file", this.modelFile.file);
      formData.append("proc", this.modelFile.proc);
      formData.append("folder", this.modelFile.folder);
      formData.append("para", JSON.stringify([
        this.modelFile.tes_file_pk,
        this.modelFile.table_name,
        this.modelFile.master_table,
        this.modelFile.master_table_pk,
      ]));

      await this.$axios({method: "post", url: "/dso/uploadfile2", data: formData}).then((res) => {
        if (res.data.data) {
          this.modelMaster.TES_FILE_PK = res.data.data.p_rtn_cur[0].PK;
          this.modelMaster.FILE_NAME = res.data.data.p_rtn_cur[0].FILE_NAME;
          this.modelMaster.FILE_CONTENT = res.data.data.p_rtn_cur[0].FILE_CONTENT;
          this.modelFile.file = null;
        }
      });
    },

    async callBackMoldItem(data) {
      this.modelMaster.TLG_MA_MOLD_PK = data.PK;
      this.modelMaster.MOLD_NAME = data.MOLD_CODE + " - " + data.MOLD_NAME;
      this.modelMaster.TLG_IT_ITEM_PK = data.TLG_IT_ITEM_PK;
    },

    async callBackEmpMain(data) {
      this.modelMaster.MAIN_EMP_PK = data.PK;
      this.modelMaster.MAIN_EMP_NAME = data.EMP_ID + " - " + data.FULL_NAME;
    },

    async callBackEmpSub(data) {
      this.modelMaster.SUB_EMP_PK = data.PK;
      this.modelMaster.SUB_EMP_NAME = data.EMP_ID + " - " + data.FULL_NAME;
    },

    async initDataList() {
      this.machineList = await this._getPBLineByGroup(23, null);
    },

    async initModel() {
      this.modelMaster._rowstatus = "i";
      this.modelMaster.PK = null;
      this.modelMaster.TLG_MA_MOLD_PK = null;
      this.modelMaster.MOLD_NAME = null;
      this.modelMaster.TLG_IT_ITEM_PK = null;
      this.modelMaster.TLG_PB_LINE_PK = null;
      this.modelMaster.MAIN_EMP_PK = null;
      this.modelMaster.MAIN_EMP_NAME = null;
      this.modelMaster.SUB_EMP_PK = null;
      this.modelMaster.SUB_EMP_NAME = null;
      this.modelMaster.MAT_LOT_NO_1 = null;
      this.modelMaster.MAT_LOT_NO_2 = null;
      this.modelMaster.DOC_NO = null;
      this.modelMaster.REVISION = null;
      this.modelMaster.REVISION_DATE = null;
      this.modelMaster.REMARK = null;
      this.modelMaster.TES_FILE_PK = null;
      this.modelMaster.FILE_CONTENT = null;
      this.modelMaster.FILE_NAME = null;
    },

    async initRevisionModel() {
      this.modelMaster._rowstatus = "i";
      this.modelMaster.PK = null;
      this.modelMaster.DOC_NO = null;
      this.modelMaster.REVISION = null;
      this.modelMaster.REVISION_DATE = null;
      this.modelMaster.REMARK = null;
      this.modelMaster.TES_FILE_PK = null;
      this.modelMaster.FILE_CONTENT = null;
      this.modelMaster.FILE_NAME = null;
    },

    callBackData() {
      this.$emit("callBackData");
      this.dialogIsShow = false;
    },
  },
};
</script>
