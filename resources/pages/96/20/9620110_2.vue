<template>
<div>
  <v-dialog id="file-dialog-custom" max-width="1000" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("upload_files") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="onClose01">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text class="pa-0">
        <v-container>
          <v-row class="pt-2" align="center" justify="space-between">
            <v-col md="6" class="pt-0">
              <v-file-input prepend-icon="mdi-paperclip" :accept="''" :label="$t('attach_file')" @change="selectedFile" v-model="txtFile"></v-file-input>
            </v-col>
            <v-col md="6" class="pt-0">
              <v-row class="mr-1">
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch" />
                <BaseButton icon_type="move_up" :btn_text="$t('upload')" :disabled="isApprove" @onclick="onCallUploadFile" />
                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isApprove" @onclick="confirmSave" />
                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isApprove" @onclick="onDeleteDialog" />
                <BaseButton icon_type="select" :btn_text="$t('select')" :disabled="isApprove" @onclick="onSelectImg" />
              </v-row>
            </v-col>
          </v-row>
          <v-row class="pt-2" align="center" justify="space-between">
            <v-col cols="12" class="pt-0">
              <v-row class="ml-1">
                  <p>double_click_to_download_file</p>
              </v-row>
              <div>
                <DataGridView column-resizing-mode="widget" ref="grdAttachFiles" sel_procedure="LG_SEL_9620110_2_1" upd_procedure="LG_UPD_9620110_2_1" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeightGrd1" @cellDblClick="onCellDbClickAtt" :filter_paras="['', P_MASTER_PK]" :update_paras="['PK', 'REMARK']" :header="[
                  { dataField: 'FILE_NAME', caption: $t('file_name'), allowEditing: false, },
                  { dataField: 'FILE_TYPE', caption: $t('file_type'), allowEditing: false, },
                  { dataField: 'FILE_SIZE', caption: $t('file_size'), allowEditing: false, },
                  { dataField: 'REMARK', caption: $t('description'), allowEditing: true, },
                  { dataField: 'CRT_BY', caption: $t('upload_by'), allowEditing: false, },
                  { dataField: 'CRT_DT', caption: $t('upload_date'), allowEditing: false, },
                ]" />
              </div>
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
    </v-card>
  </v-dialog>

</div>
</template>

<script>
export default {
  name: 'free-item-dialog',
  components: {},
  data: () => ({
    dialogIsShow: false,
    P_MASTER_PK: "",
    fileSave: null,
    txtFile: [],
    isApprove: false
  }),
  watch: {
    dialogIsShow(val) {
      if (val === false) {
        this.$refs.grdAttachFiles.setDataSource([])
      } else {
        try {
          this.fileSave = null;
          this.txtFile = [];
          setTimeout(() => {
            this.$refs.grdAttachFiles.loadData();
          }, 1000);
        } catch (e) {

        }
      }
    },
  },
  mounted() {
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    limitHeightGrd1() {
      return this.windowHeight * 0.25
    }
  },
  created() {},
  methods: {
    onClose01(){
      this.$emit("refreshGrid")
      this.dialogIsShow = false
    },
    onSelectImg() {
      let row2 = this.$refs.grdAttachFiles.getSelectRowsData()
      if (row2.length > 0) {
        this.$emit("callBackData", row2[0].FILE_CONTENT)
        this.dialogIsShow = false
      } else {
        this.showNotification("warning", this.$t("please_choose_one_row"), "", 3000)
      }

    },
    onSearch() {
      this.$refs.grdAttachFiles.loadData();
    },
    selectedFile(file) {
      if (file == "" || file == "undefined") {
        return;
      }
      this.fileSave = file;
    },
    onCallUploadFile() {
      if (this.txtFile.length == 0 || !this._hasValue(this.P_MASTER_PK)) {
        return;
      }
      this.UploadFile();
    },

    async UploadFile() {
      if (this.fileSave) {
        let params = [
          0, //p_tes_file_pk
          "", //table_name
          "TLG_INSP_ENTRY_D", //p_master_table
          this.P_MASTER_PK, //p_master_table_pk
        ];
        const fd = new FormData();
        fd.append("file", this.fileSave);
        fd.append("proc", "LG_UPD_9620110_2_2");
        fd.append("para", JSON.stringify(params));

        const res = await this.$axios({
          method: "post",
          url: "/dso/uploadfile",
          data: fd,
        });
        if (res.data.data) {
          this.showNotification(
            "success",
            this.$t("process_success", "common"),
            ""
          );
          this.fileSave = null;
          this.txtFile = [];
          this.$refs.grdAttachFiles.loadData();
        } else {
          this.showNotification(
            "danger",
            this.$t("error_occurs", "common"),
            ""
          );
        }
      }
    },

    onDeleteDialog() {
      this.$refs.grdAttachFiles.deleteRows();
    },

    confirmSave() {
      this.$refs.grdAttachFiles.saveData();
    },

    onCellDbClickAtt(_event) {
      let arrayBuffer = _event.data.FILE_CONTENT.data;

      var baseData = new Uint8Array(arrayBuffer);
      saveAs(
        new Blob([baseData], {
          type: "application/octet-stream",
        }),
        [_event.data.FILE_NAME]
      );
    },

    callBackData(_data) {
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },

  }
}
</script>
